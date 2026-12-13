// AI-assisted by Codex: repeatable schema/catalog initialization with transaction and advisory lock.
// Non-destructive, repeatable schema initialization; run as a deployment job.
const { Client } = require('pg');
const fs = require('node:fs');
const path = require('node:path');
require('dotenv').config();
const { seedCatalog } = require('./seed-catalog.cjs');

async function main() {
  // Prefer a direct endpoint for migrations; the web application may use a pooled endpoint.
  const client = new Client({ connectionString: process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL, connectionTimeoutMillis: 30000 });
  await client.connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(5723601)');
    await client.query(fs.readFileSync(path.join(__dirname, '../db/init.sql'), 'utf8'));
    await seedCatalog(client);
    await client.query('COMMIT');
    console.log('VolunteerConnect schema initialized successfully. Existing data preserved.');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    await client.end();
  }
}
main().catch(error => { console.error('Database initialization failed:', error.message); process.exitCode = 1; });
