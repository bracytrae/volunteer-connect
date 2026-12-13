const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
  max: 5,
  idleTimeoutMillis: 30000,
});

pool.on('error', (error) => console.error('Idle database connection error:', error.message));

module.exports = {
  query: (sql, params) => pool.query(sql, params),
  close: () => pool.end(),
};
