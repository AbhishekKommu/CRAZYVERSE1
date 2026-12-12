const API = {
  async req(path, method='GET', body=null) {
    const headers = {'Content-Type':'application/json'};
    const tok = Store.get('cv_token'); if (tok) headers.Authorization = 'Bearer ' + tok;
    const r = await fetch('/api' + path, {method, headers, body: body ? JSON.stringify(body) : null});
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || 'Request failed');
    return data;
  },
  get: p => API.req(p), post: (p, b) => API.req(p, 'POST', b)
};

async function saveScore(game, score) {
  if (!Store.get('cv_token')) return 'Log in to save your score on the leaderboard';
  try { await API.post('/games/score', {game, score}); return 'Score saved! 🏆'; }
  catch (e) { return e.message; }
}
