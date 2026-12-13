// Runs only against a disposable CI database, never against production.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
if (process.env.CI !== 'true' || !process.env.DATABASE_URL || new URL(process.env.DATABASE_URL).hostname !== '127.0.0.1') {
  throw new Error('This check requires the disposable localhost CI database.');
}
const request = require('supertest');
const db = require('../src/db');
const app = require('../src/app');
const { seedCatalog, catalog } = require('./seed-catalog.cjs');

async function main() {
  await db.query(fs.readFileSync(path.join(__dirname, '../db/init.sql'), 'utf8'));
  await seedCatalog(db);
  await db.query(fs.readFileSync(path.join(__dirname, '../db/init.sql'), 'utf8'));
  await seedCatalog(db);
  const list = await request(app).get('/api/opportunities').expect(200);
  assert.equal(list.body.opportunities.length, catalog.length, 'Repeat initialization must not duplicate real listings.');
  assert.ok(list.body.opportunities.every(o => o.source_url.startsWith('https://') && o.event_date === null));
  await request(app).get('/api/ready').expect(200);
  const filtered = await request(app).get('/api/opportunities?category=Education&q=literacy').expect(200);
  assert.equal(filtered.body.opportunities.length, 1);
  const dated = await request(app).get('/api/opportunities?from=2099-01-01').expect(200);
  assert.equal(dated.body.opportunities.length, catalog.length, 'Ongoing programs must not receive fabricated dates or disappear from date searches.');
  const suggested = await request(app).get('/api/recommendations?interests=education').expect(200);
  assert.equal(suggested.body.recommendations[0].category, 'Education');
  const id = list.body.opportunities[0].id;
  const detail = await request(app).get(`/api/opportunities/${id}`).expect(200);
  assert.equal(detail.body.opportunity.id, id);
  await request(app).post('/api/hours').send({ opportunityId: id, hours: 2.5 }).expect(400);
  await request(app).post('/api/registrations').send({ opportunityId: id }).expect(201);
  await request(app).post('/api/registrations').send({ opportunityId: id }).expect(409);
  await request(app).post('/api/hours').send({ opportunityId: id, hours: 2.5 }).expect(201);
  const dashboard = await request(app).get('/api/dashboard').expect(200);
  assert.equal(dashboard.body.totalHours, 2.5);
  assert.ok(dashboard.body.registrations.some(r => r.opportunity_id === id));
  await request(app).delete(`/api/registrations/${id}`).expect(200);
  await request(app).delete(`/api/registrations/${id}`).expect(404);
  const afterCancel = await request(app).get('/api/dashboard').expect(200);
  assert.equal(afterCancel.body.registrations.length, 0);
  assert.equal(afterCancel.body.totalHours, 2.5, 'Cancellation must preserve completed service hours.');
  await request(app).post('/api/hours').send({ opportunityId: id, hours: 1 }).expect(400);
  await request(app).post('/api/registrations').send({ opportunityId: id }).expect(201);
  console.log('PostgreSQL integration check passed.');
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => db.close());
