// AI-assisted by Codex: PostgreSQL pool configuration; verified through real database integration checks.
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // A scale-to-zero hosted database may need time to wake before accepting a connection.
  connectionTimeoutMillis: 15000,
  max: 5,
  idleTimeoutMillis: 30000,
});

pool.on('error', (error) => console.error('Idle database connection error:', error.message));

module.exports = {
  query: (sql, params) => pool.query(sql, params),
  close: () => pool.end(),
};
