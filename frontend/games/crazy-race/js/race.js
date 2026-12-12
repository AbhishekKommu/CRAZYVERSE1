(() => {
  const c = document.getElementById('game'), x = c.getContext('2d');
  const W = c.width = 360, H = c.height = 560, LANES = 3, LW = W / LANES, PY = H - 110;
  const COLORS = ['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93'];
  let s, raf, best = Store.get('cv_best_race', 0);
  document.getElementById('best').textContent = best;
  const accent = () => getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#0ff';

  function reset() { s = {lane:1, px:LW*1.5, cars:[], score:0, speed:4, t:0, off:0, over:false}; document.getElementById('status').textContent = ''; }
  function car(cx, cy, col) {
    x.fillStyle = col; x.fillRect(cx-20, cy-35, 40, 70);
    x.fillStyle = 'rgba(255,255,255,.7)'; x.fillRect(cx-14, cy-22, 28, 18);
    x.fillStyle = '#111'; [[-24,-26],[20,-26],[-24,14],[20,14]].forEach(([a,b]) => x.fillRect(cx+a, cy+b, 5, 14));
  }
  function move(d) { if (!s.over) s.lane = Math.max(0, Math.min(LANES-1, s.lane + d)); }
  function update() {
    s.t++; s.off = (s.off + s.speed) % 40;
    s.px += ((s.lane*LW + LW/2) - s.px) * 0.25;
    if (s.t % Math.max(22, Math.floor(70 - s.speed*3)) === 0)
      s.cars.push({lane:Math.floor(Math.random()*LANES), y:-60, col:COLORS[Math.floor(Math.random()*COLORS.length)]});
    s.cars.forEach(e => e.y += s.speed * 1.2);
    s.cars = s.cars.filter(e => { if (e.y > H + 60) { s.score += 10; return false; } return true; });
    s.speed = 4 + s.score / 150;
    for (const e of s.cars) if (Math.abs(e.y - PY) < 66 && Math.abs((e.lane*LW + LW/2) - s.px) < 40) return end();
    document.getElementById('score').textContent = s.score;
  }
  function draw() {
    x.fillStyle = '#2b2b3a'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#fff'; x.lineWidth = 4; x.setLineDash([24, 16]); x.lineDashOffset = -s.off;
    for (let i = 1; i < LANES; i++) { x.beginPath(); x.moveTo(i*LW, 0); x.lineTo(i*LW, H); x.stroke(); }
    x.setLineDash([]);
    s.cars.forEach(e => car(e.lane*LW + LW/2, e.y, e.col));
    car(s.px, PY, accent());
    if (s.over) { x.fillStyle = 'rgba(0,0,0,.65)'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; x.textAlign = 'center';
      x.font = 'bold 36px sans-serif'; x.fillText('CRASH!', W/2, H/2 - 10); x.font = '20px sans-serif'; x.fillText('Score ' + s.score + ' - press Space', W/2, H/2 + 30); }
  }
  async function end() {
    s.over = true;
    if (s.score > best) { best = s.score; Store.set('cv_best_race', best); document.getElementById('best').textContent = best; }
    if (Store.get('cv_token')) {
      try { await API.post('/games/score', {game:'crazy-race', score:s.score}); document.getElementById('status').textContent = 'Score saved!'; }
      catch (e) { document.getElementById('status').textContent = e.message; }
    } else document.getElementById('status').textContent = 'Log in to save scores';
  }
  function loop() { if (!s.over) update(); draw(); raf = requestAnimationFrame(loop); }
  function restart() { reset(); }
  document.addEventListener('keydown', e => {
    if (['ArrowLeft','a','A'].includes(e.key)) move(-1);
    if (['ArrowRight','d','D'].includes(e.key)) move(1);
    if ((e.key === ' ' || e.key === 'Enter') && s.over) { e.preventDefault(); restart(); }
  });
  c.addEventListener('pointerdown', e => { if (s.over) return restart(); const r = c.getBoundingClientRect(); move(e.clientX - r.left < r.width/2 ? -1 : 1); });
  document.getElementById('restart').onclick = restart;
  reset(); loop();
})();
