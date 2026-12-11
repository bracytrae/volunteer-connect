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

async function main() {
  await db.query(fs.readFileSync(path.join(__dirname, '../db/init.sql'), 'utf8'));
  const list = await request(app).get('/api/opportunities').expect(200);
  assert.ok(list.body.opportunities.length > 0);
  const id = list.body.opportunities[0].id;
  await request(app).post('/api/hours').send({ opportunityId: id, hours: 2.5 }).expect(400);
  await request(app).post('/api/registrations').send({ opportunityId: id }).expect(201);
  await request(app).post('/api/registrations').send({ opportunityId: id }).expect(409);
  await request(app).post('/api/hours').send({ opportunityId: id, hours: 2.5 }).expect(201);
  const dashboard = await request(app).get('/api/dashboard').expect(200);
  assert.equal(dashboard.body.totalHours, 2.5);
  assert.ok(dashboard.body.registrations.some(r => r.opportunity_id === id));
  console.log('PostgreSQL integration check passed.');
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => db.close());
