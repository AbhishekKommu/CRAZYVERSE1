let current = 'crazy-race';
function drawTabs() {
  const el = document.getElementById('tabs');
  el.innerHTML = CV_GAMES.map(g => `<button class="tab${g.slug === current ? ' active' : ''}" data-g="${g.slug}">${g.icon} ${g.name}</button>`).join('');
  el.querySelectorAll('.tab').forEach(b => b.onclick = () => { current = b.dataset.g; drawTabs(); loadBoard(current); });
}
async function loadBoard(game) {
  const body = document.getElementById('board'), pod = document.getElementById('podium');
  try {
    const rows = (await API.get('/leaderboard/' + game)).scores;
    const medals = ['🥇', '🥈', '🥉'];
    const top3 = rows.slice(0, 3);
    pod.innerHTML = [1, 0, 2].filter(i => top3[i]).map(i =>
      `<div class="pod p${i+1}"><div class="medal">${medals[i]}</div><div class="nm">${top3[i].username}</div><div class="sc">${top3[i].score}</div></div>`).join('');
    body.innerHTML = rows.length
      ? rows.map((r, i) => `<tr><td>${medals[i] || i + 1}</td><td>${r.username}</td><td>${r.score}</td></tr>`).join('')
      : '<tr><td colspan="3">No scores yet - go play!</td></tr>';
  } catch (e) { body.innerHTML = '<tr><td colspan="3">' + e.message + '</td></tr>'; }
}
document.addEventListener('DOMContentLoaded', () => { drawTabs(); loadBoard(current); });
