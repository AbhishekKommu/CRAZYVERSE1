const KEYS = {d:0, f:1, j:2, k:3, D:0, F:1, J:2, K:3, ArrowLeft:0, ArrowDown:1, ArrowUp:2, ArrowRight:3};
let started = false;
function go() { if (started) return; started = true; document.getElementById('overlay').style.display = 'none'; Game.begin(); }
document.addEventListener('DOMContentLoaded', () => {
  Game.init();
  document.getElementById('startBtn').onclick = go;
  const c = document.getElementById('game');
  c.addEventListener('pointerdown', e => {
    if (!started) return;
    const r = c.getBoundingClientRect(); Game.press(Math.min(3, Math.max(0, Math.floor((e.clientX - r.left) / r.width * 4))));
  });
});
document.addEventListener('keydown', e => {
  if (!started) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } return; }
  if (Object.prototype.hasOwnProperty.call(KEYS, e.key)) { e.preventDefault(); if (!e.repeat) Game.press(KEYS[e.key]); }
});
