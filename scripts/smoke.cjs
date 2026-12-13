// AI-assisted by Codex: read-only deployment checks gate promotion of the candidate revision.
// Read-only deployment verification; never creates or deletes live demo data.
const assert = require('node:assert/strict');
const base = process.argv[2];
if (!base || !/^https?:\/\//.test(base)) throw Error('Pass the application URL.');
async function read(route) {
  const response = await fetch(`${base}${route}`, { signal: AbortSignal.timeout(45000) });
  assert.equal(response.status, 200, `${route} must return 200`);
  return response.json();
}
async function main() {
  assert.equal((await read('/api/health')).status, 'ok');
  assert.equal((await read('/api/ready')).status, 'ready');
  const list = await read('/api/opportunities');
  assert.ok(list.opportunities.length > 0);
  const detail = await read(`/api/opportunities/${list.opportunities[0].id}`);
  assert.equal(detail.opportunity.id, list.opportunities[0].id);
  const filtered = await read('/api/opportunities?category=Education');
  assert.ok(filtered.opportunities.length > 0);
  assert.ok(filtered.opportunities.every(o => o.category === 'Education'));
  const recommendations = await read('/api/recommendations?interests=education');
  assert.ok(Array.isArray(recommendations.recommendations));
  const dashboard = await read('/api/dashboard');
  assert.ok(dashboard.student);
  assert.equal(typeof dashboard.totalHours, 'number');
  console.log(`Deployment smoke checks passed: ${base}`);
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
