const request = require('supertest');
jest.mock('../src/db', () => ({ query: jest.fn() }));
const db = require('../src/db');
const app = require('../src/app');
const { recommend } = require('../src/recommendations');
beforeEach(() => jest.clearAllMocks());

// AI-assisted by Codex: regression checks from the final error-handling audit.
test('malformed JSON returns an actionable 400 without exposing the request', async () => {
  const response = await request(app).post('/api/hours')
    .set('Content-Type', 'application/json').send('{"private-input":');
  expect(response.status).toBe(400);
  expect(response.body).toEqual({ error: 'Send a valid JSON request body.' });
  expect(db.query).not.toHaveBeenCalled();
});

test('oversized JSON returns 413 before querying the database', async () => {
  const response = await request(app).post('/api/hours').send({ input: 'x'.repeat(11000) });
  expect(response.status).toBe(413);
  expect(response.body).toEqual({ error: 'Request body must be 10 KB or smaller.' });
  expect(db.query).not.toHaveBeenCalled();
});

test('database failures return a generic error without internal connection details', async () => {
  const log = jest.spyOn(console, 'error').mockImplementation(() => {});
  db.query.mockRejectedValueOnce(new Error('internal connection detail'));
  try {
    const response = await request(app).get('/api/dashboard');
    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Something went wrong. Please try again shortly.' });
  } finally {
    log.mockRestore();
  }
});

test('search and category values are passed as SQL parameters', async () => {
  db.query.mockResolvedValueOnce({ rows: [] });
  await request(app).get('/api/opportunities').query({ q: "' OR 1=1 --", category: 'Education' }).expect(200);
  expect(db.query.mock.calls[0][1]).toEqual([1, "' OR 1=1 --", 'Education', null, null]);
});

test.each([
  { from: '2026-02-30' }, { from: '2026-12-20', to: '2026-12-01' },
  { q: ['one', 'two'] }, { to: 'yesterday' }, { q: 'x'.repeat(121) }, { from: '0000-01-01' },
])('invalid filters are rejected before a query: %j', async query => {
  await request(app).get('/api/opportunities').query(query).expect(400);
  expect(db.query).not.toHaveBeenCalled();
});

test('details return the selected event and a missing event returns 404', async () => {
  db.query.mockResolvedValueOnce({ rows: [{ id: 2, title: 'Park Cleanup' }] });
  const response = await request(app).get('/api/opportunities/2').expect(200);
  expect(response.body.opportunity.title).toBe('Park Cleanup');
  db.query.mockResolvedValueOnce({ rows: [] });
  await request(app).get('/api/opportunities/999').expect(404);
});

test.each(['/api/opportunities/not-an-id', '/api/registrations/0'])('invalid ID is rejected: %s', async url => {
  const method = url.includes('registrations') ? 'delete' : 'get';
  await request(app)[method](url).expect(400);
  expect(db.query).not.toHaveBeenCalled();
});

test('cancellation is scoped to the demo student and does not delete hours', async () => {
  db.query.mockResolvedValueOnce({ rows: [{ id: 8 }] });
  await request(app).delete('/api/registrations/2').expect(200, { cancelled: true });
  expect(db.query.mock.calls[0][1]).toEqual([1, 2]);
  expect(db.query.mock.calls[0][0]).not.toContain('service_hours');
  db.query.mockResolvedValueOnce({ rows: [] });
  await request(app).delete('/api/registrations/2').expect(404);
});

const events = [
  { id: 1, title: 'Food Drive', category: 'Community', description: 'Sort food donations.', event_date: '2026-12-20' },
  { id: 2, title: 'After-School Tutoring', category: 'Education', description: 'Help students with mathematics and reading.', event_date: '2026-12-25' },
  { id: 3, title: 'Park Cleanup', category: 'Environment', description: 'Collect litter and care for parks.', event_date: '2026-12-22' },
];

test('content-based recommendations rank matching interests and explain their result', () => {
  const matches = recommend(events, 'education reading');
  expect(matches[0].id).toBe(2);
  expect(matches[0].score).toBeGreaterThan(0);
  expect(matches[0].reason).toContain('reading');
  expect(recommend(events, 'astronomy')).toEqual([]);
  expect(recommend(events, '').map(e => e.id)).toEqual([1, 3, 2]);
});

test('recommendation API excludes existing registrations in its database query', async () => {
  db.query.mockResolvedValueOnce({ rows: events });
  const response = await request(app).get('/api/recommendations?interests=education').expect(200);
  expect(response.body.recommendations[0].id).toBe(2);
  expect(db.query.mock.calls[0][0]).toContain('NOT EXISTS');
});

test('overlong interest profiles are rejected', async () => {
  await request(app).get('/api/recommendations').query({ interests: 'x'.repeat(501) }).expect(400);
  expect(db.query).not.toHaveBeenCalled();
});

test('official catalog has distinct HTTPS sources and honest ongoing schedules', () => {
  const catalog = require('../db/real-opportunities.json');
  expect(catalog.length).toBeGreaterThanOrEqual(12);
  expect(new Set(catalog.map(o => o.source_url)).size).toBe(catalog.length);
  for (const o of catalog) {
    expect(new URL(o.source_url).protocol).toBe('https:');
    expect(o.event_date).toBeNull();
    expect(o.schedule.length).toBeGreaterThan(5);
    expect(o.verified_on).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  }
});

test('categories reflect the real programs, including remote research', async () => {
  const response = await request(app).get('/api/categories').expect(200);
  expect(response.body.categories).toContain('Research');
  expect(response.body.categories).toContain('Accessibility');
  expect(db.query).not.toHaveBeenCalled();
});

test('recommendations support ongoing opportunities without fabricated dates', () => {
  const matches = recommend([{ ...events[1], event_date: null }], 'education');
  expect(matches[0].event_date).toBeNull();
  expect(matches[0].score).toBeGreaterThan(0);
});
