// AI-assisted by Codex: official-source catalog upsert; preserves existing registrations and hour logs.
const catalog = require('../db/real-opportunities.json');

async function seedCatalog(connection) {
  for (const o of catalog) {
    const url = new URL(o.source_url);
    if (url.protocol !== 'https:') throw new Error('Catalog source URLs must use HTTPS.');
    await connection.query(`INSERT INTO opportunities
      (title, organization, description, location, event_date, category, schedule, source_url, verified_on, is_sample)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,FALSE)
      ON CONFLICT (source_url) DO UPDATE SET
        title=EXCLUDED.title, organization=EXCLUDED.organization, description=EXCLUDED.description,
        location=EXCLUDED.location, event_date=EXCLUDED.event_date, category=EXCLUDED.category,
        schedule=EXCLUDED.schedule, verified_on=EXCLUDED.verified_on, is_sample=FALSE`,
    [o.title,o.organization,o.description,o.location,o.event_date,o.category,o.schedule,o.source_url,o.verified_on]);
  }
}
module.exports = { seedCatalog, catalog };
