// AI-assisted by Codex: TF-IDF/cosine ranking, with ranking and exclusion checks in the test suite.
// A small, local content-based recommender. No external model or personal data transfer.
const stopWords = new Set(['a', 'an', 'and', 'at', 'for', 'i', 'in', 'of', 'the', 'to', 'with', 'want', 'like']);
const tokens = text => String(text).toLowerCase().match(/[a-z]{3,}/g)?.filter(t => !stopWords.has(t)) || [];

function recommend(opportunities, interests) {
  const query = tokens(interests);
  const documents = opportunities.map(o => tokens(`${o.title} ${o.category} ${o.organization} ${o.description}`));
  const vocabulary = [...new Set([...documents.flat(), ...query])];
  const idf = vocabulary.map(term => Math.log((documents.length + 1) /
    (documents.filter(doc => doc.includes(term)).length + 1)) + 1);
  const vector = words => vocabulary.map((term, i) => words.filter(w => w === term).length * idf[i]);
  const profile = vector(query);
  const norm = v => Math.sqrt(v.reduce((sum, n) => sum + n * n, 0));
  return opportunities.map((o, i) => {
    const candidate = vector(documents[i]);
    const denominator = norm(profile) * norm(candidate);
    const score = denominator ? profile.reduce((sum, n, j) => sum + n * candidate[j], 0) / denominator : 0;
    const matched = [...new Set(query.filter(word => documents[i].includes(word)))];
    return { ...o, score: Number(score.toFixed(4)),
      reason: matched.length ? `Matches your interests: ${matched.join(', ')}.` : 'An upcoming opportunity to explore.' };
  }).filter(o => !query.length || o.score > 0)
    .sort((a, b) => b.score - a.score || new Date(a.event_date) - new Date(b.event_date) || a.id - b.id)
    .slice(0, 3);
}

module.exports = { recommend };
