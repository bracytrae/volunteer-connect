// AI-assisted by Codex: API validation, search/details, tracker cancellation and recommendation routes.
// Behavior is checked by Jest/Supertest and scripts/check-postgres.cjs; see docs/AI_USAGE_LOG.md.
const express = require('express');
const path = require('path');
const db = require('./db');
const { recommend } = require('./recommendations');
const catalog = require('../db/real-opportunities.json');

const app = express();
const DEMO_STUDENT_ID = 1; // MVP only; replace with authenticated users later.

app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

const handle = (fn) => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);
const validId = (value) => Number.isSafeInteger(value) && value > 0;

app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'VolunteerConnect' }));
app.get('/api/categories', (_req, res) => res.json({ categories: [...new Set(catalog.map(o => o.category))].sort() }));
app.get('/api/ready', handle(async (_req, res) => {
  await db.query('SELECT 1 FROM students WHERE id = $1', [DEMO_STUDENT_ID]);
  res.json({ status: 'ready' });
}));

app.get('/api/opportunities', handle(async (req, res) => {
  const { q = '', category = '', from = '', to = '' } = req.query;
  const validDate = (v) => !v || (/^\d{4}-\d{2}-\d{2}$/.test(v) && Number(v.slice(0, 4)) > 0 &&
    !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v);
  if ([q, category, from, to].some(v => typeof v !== 'string') ||
      q.length > 120 || category.length > 60 || !validDate(from) || !validDate(to) ||
      (from && to && from > to)) {
    return res.status(400).json({ error: 'Use valid search text, category, and date range.' });
  }
  const { rows } = await db.query(`
    SELECT o.id, o.title, o.organization, o.description, o.location,
           o.event_date, o.category, o.schedule, o.source_url, o.verified_on,
           EXISTS (
             SELECT 1 FROM registrations r
             WHERE r.opportunity_id = o.id AND r.student_id = $1
           ) AS registered
    FROM opportunities o
    WHERE NOT o.is_sample
      AND ($2 = '' OR STRPOS(LOWER(CONCAT_WS(' ', o.title, o.organization, o.description, o.location, o.category)), LOWER($2)) > 0)
      AND ($3 = '' OR LOWER(o.category) = LOWER($3))
      AND ($4::date IS NULL OR o.event_date IS NULL OR o.event_date >= $4::date)
      AND ($5::date IS NULL OR o.event_date IS NULL OR o.event_date <= $5::date)
    ORDER BY o.event_date ASC NULLS LAST, o.id ASC
  `, [DEMO_STUDENT_ID, q.trim(), category, from || null, to || null]);
  res.json({ opportunities: rows });
}));

app.get('/api/opportunities/:id', handle(async (req, res) => {
  const id = Number(req.params.id);
  if (!validId(id)) return res.status(400).json({ error: 'A valid event ID is required.' });
  const { rows } = await db.query(`SELECT o.*,
    EXISTS (SELECT 1 FROM registrations r WHERE r.opportunity_id = o.id AND r.student_id = $1) AS registered
    FROM opportunities o WHERE o.id = $2`, [DEMO_STUDENT_ID, id]);
  if (!rows.length) return res.status(404).json({ error: 'Opportunity not found.' });
  res.json({ opportunity: rows[0] });
}));

app.get('/api/recommendations', handle(async (req, res) => {
  const interests = req.query.interests || '';
  if (typeof interests !== 'string' || interests.length > 500) {
    return res.status(400).json({ error: 'Enter up to 500 characters of interests.' });
  }
  const { rows } = await db.query(`SELECT o.* FROM opportunities o
    WHERE NOT o.is_sample AND (o.event_date IS NULL OR o.event_date >= CURRENT_DATE) AND NOT EXISTS (
      SELECT 1 FROM registrations r WHERE r.opportunity_id = o.id AND r.student_id = $1
    ) ORDER BY o.event_date, o.id`, [DEMO_STUDENT_ID]);
  res.json({ method: 'Content-based TF-IDF similarity', recommendations: recommend(rows, interests) });
}));

app.post('/api/registrations', handle(async (req, res) => {
  const opportunityId = req.body?.opportunityId;
  if (!validId(opportunityId)) {
    return res.status(400).json({ error: 'A valid opportunityId is required.' });
  }

  const opportunity = await db.query('SELECT id FROM opportunities WHERE id = $1', [opportunityId]);
  if (opportunity.rows.length === 0) {
    return res.status(404).json({ error: 'Opportunity not found.' });
  }

  const result = await db.query(`
    INSERT INTO registrations (student_id, opportunity_id)
    VALUES ($1, $2)
    ON CONFLICT (student_id, opportunity_id) DO NOTHING
    RETURNING id, student_id, opportunity_id
  `, [DEMO_STUDENT_ID, opportunityId]);
  if (result.rows.length === 0) {
    return res.status(409).json({ error: 'You are already registered for this event.' });
  }
  res.status(201).json({ registration: result.rows[0] });
}));

app.delete('/api/registrations/:opportunityId', handle(async (req, res) => {
  const id = Number(req.params.opportunityId);
  if (!validId(id)) return res.status(400).json({ error: 'A valid event ID is required.' });
  const { rows } = await db.query(`DELETE FROM registrations
    WHERE student_id = $1 AND opportunity_id = $2 RETURNING id`, [DEMO_STUDENT_ID, id]);
  if (!rows.length) return res.status(404).json({ error: 'Registration not found.' });
  res.json({ cancelled: true });
}));

app.get('/api/dashboard', handle(async (_req, res) => {
  const [student, registrations, hourLogs, total] = await Promise.all([
    db.query('SELECT id, name, email FROM students WHERE id = $1', [DEMO_STUDENT_ID]),
    db.query(`
      SELECT r.id AS registration_id, o.id AS opportunity_id,
             o.title, o.organization, o.event_date, o.location, o.source_url, o.schedule
      FROM registrations r
      JOIN opportunities o ON o.id = r.opportunity_id
      WHERE r.student_id = $1
      ORDER BY o.event_date ASC
    `, [DEMO_STUDENT_ID]),
    db.query(`
      SELECT h.id, h.hours, h.service_date, o.title
      FROM service_hours h
      JOIN opportunities o ON o.id = h.opportunity_id
      WHERE h.student_id = $1
      ORDER BY h.logged_at DESC, h.id DESC
      LIMIT 20
    `, [DEMO_STUDENT_ID]),
    db.query('SELECT COALESCE(SUM(hours), 0) AS total_hours FROM service_hours WHERE student_id = $1', [DEMO_STUDENT_ID]),
  ]);
  res.json({
    student: student.rows[0] ?? null,
    registrations: registrations.rows,
    hourLogs: hourLogs.rows.map((log) => ({ ...log, hours: Number(log.hours) })),
    totalHours: Number(total.rows[0]?.total_hours ?? 0),
  });
}));

app.post('/api/hours', handle(async (req, res) => {
  const { opportunityId, hours } = req.body ?? {};
  if (!validId(opportunityId) || typeof hours !== 'number' ||
      !Number.isFinite(hours) || hours <= 0 || hours > 24 ||
      !Number.isInteger(hours * 4)) {
    return res.status(400).json({ error: 'Enter an event and 0.25–24 hours in quarter-hour increments.' });
  }

  // Only allow logs for events the demo student has registered for.
  const result = await db.query(`
    INSERT INTO service_hours (student_id, opportunity_id, hours)
    SELECT $1, $2, $3
    WHERE EXISTS (
      SELECT 1 FROM registrations
      WHERE student_id = $1 AND opportunity_id = $2
    )
    RETURNING id, student_id, opportunity_id, hours, service_date
  `, [DEMO_STUDENT_ID, opportunityId, hours]);
  if (result.rows.length === 0) {
    return res.status(400).json({ error: 'Register for an event before logging hours.' });
  }
  res.status(201).json({ log: { ...result.rows[0], hours: Number(result.rows[0].hours) } });
}));

app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found.' }));
app.use((err, _req, res, _next) => {
  // AI-assisted by Codex: report parser failures without echoing submitted data.
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Send a valid JSON request body.' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body must be 10 KB or smaller.' });
  }
  console.error('API error:', err);
  res.status(500).json({ error: 'Something went wrong. Please try again shortly.' });
});

module.exports = app;
