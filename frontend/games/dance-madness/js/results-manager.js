document.addEventListener('DOMContentLoaded', async () => {
  const r = JSON.parse(localStorage.getItem('cv_dance_result') || 'null');
  const box = document.getElementById('res');
  if (!r) { box.innerHTML = '<p>No result yet - play a round first!</p>'; return; }
  box.innerHTML = `<h2 class="big">${r.score}</h2><p>points</p><div class="row">
    <div class="stat"><b>${r.perfect}</b>Perfect</div><div class="stat"><b>${r.good}</b>Good</div><div class="stat"><b>${r.miss}</b>Miss</div></div>
    <div class="row"><div class="stat"><b>${r.maxCombo}</b>Max combo</div><div class="stat"><b>${r.accuracy}%</b>Accuracy</div></div>`;
  document.getElementById('status').textContent = await saveScore('dance-madness', r.score);
  localStorage.removeItem('cv_dance_result');
});
