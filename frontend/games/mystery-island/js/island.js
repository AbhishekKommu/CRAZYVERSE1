(() => {
  const T = 32, N = 15, SEE = 3.2, c = document.getElementById('game'), x = c.getContext('2d'), $ = id => document.getElementById(id);
  c.width = c.height = T * N;
  let g, timer, crabTimer;
  const free = (m, a, b) => a >= 0 && b >= 0 && a < N && b < N && (m[b][a] === 'G' || m[b][a] === 'S');

  function build() {
    for (;;) {
      const m = [];
      for (let y = 0; y < N; y++) { m[y] = []; for (let a = 0; a < N; a++) {
        const d = Math.hypot(a - 7, y - 7) + Math.random() * 1.6;
        m[y][a] = d < 6.6 ? (Math.random() < .14 ? 'T' : Math.random() < .06 ? 'R' : d > 5.4 ? 'S' : 'G') : 'W';
      } }
      [[7,7],[6,7],[8,7],[7,6],[7,8]].forEach(([a, b]) => m[b][a] = 'G');
      const seen = new Set(['7,7']), q = [[7, 7]];
      while (q.length) { const [a, b] = q.shift();
        for (const [da, db] of [[1,0],[-1,0],[0,1],[0,-1]]) { const na = a + da, nb = b + db, k = na + ',' + nb;
          if (free(m, na, nb) && !seen.has(k)) { seen.add(k); q.push([na, nb]); } } }
      const far = [...seen].map(k => k.split(',').map(Number)).filter(([a, b]) => Math.abs(a - 7) + Math.abs(b - 7) >= 3);
      if (far.length >= 12) return {m, far: far.sort(() => Math.random() - .5)};
    }
  }
  function reveal() {
    for (let y = 0; y < N; y++) for (let a = 0; a < N; a++) if (Math.hypot(a - g.px, y - g.py) <= SEE) g.seen.add(a + ',' + y);
  }
  function start() {
    clearInterval(timer); clearInterval(crabTimer);
    const {m, far} = build();
    g = {m, px: 7, py: 7, chests: far.slice(0, 5).map(([a, b]) => ({x: a, y: b, got: false})),
         crabs: far.slice(5, 8).map(([a, b]) => ({x: a, y: b})), hearts: 3, time: 90, got: 0, over: false, seen: new Set(), inv: 0};
    reveal(); hud(); $('msg').textContent = ''; $('again').style.display = 'none';
    timer = setInterval(() => { if (g.over) return; g.time--; if (g.time <= 0) end(false); hud(); }, 1000);
    crabTimer = setInterval(moveCrabs, 500);
  }
  function hud() {
    $('hearts').textContent = '\u2764\uFE0F'.repeat(Math.max(0, g.hearts)) || '\u{1F480}';
    $('time').textContent = Math.max(0, g.time) + 's'; $('chests').textContent = g.got + '/5';
    const left = g.chests.filter(ch => !ch.got).map(ch => Math.abs(ch.x - g.px) + Math.abs(ch.y - g.py));
    $('near').textContent = left.length ? Math.min(...left) + ' steps' : '-';
  }
  function hit() {
    if (g.over || Date.now() < g.inv) return;
    if (g.crabs.some(cr => cr.x === g.px && cr.y === g.py)) {
      g.hearts--; g.inv = Date.now() + 1200; $('msg').textContent = '\u{1F980} Ouch! A crab pinched you!';
      if (g.hearts <= 0) end(false);
    }
  }
  function move(dx, dy) {
    if (!g || g.over) return;
    const nx = g.px + dx, ny = g.py + dy; if (!free(g.m, nx, ny)) return;
    g.px = nx; g.py = ny; reveal();
    const ch = g.chests.find(k => !k.got && k.x === nx && k.y === ny);
    if (ch) { ch.got = true; g.got++; $('msg').textContent = '\u{1F9F0} You found a treasure chest!'; if (g.got === 5) return end(true); }
    hit(); hud();
  }
  function moveCrabs() {
    if (g.over) return;
    for (const cr of g.crabs) {
      const dirs = [[1,0],[-1,0],[0,1],[0,-1]].sort(() => Math.random() - .5);
      for (const [dx, dy] of dirs) { const nx = cr.x + dx, ny = cr.y + dy;
        if (free(g.m, nx, ny) && !g.crabs.some(o => o !== cr && o.x === nx && o.y === ny)) { cr.x = nx; cr.y = ny; break; } }
    }
    hit(); hud();
  }
  async function end(win) {
    g.over = true; clearInterval(timer); clearInterval(crabTimer);
    const score = g.got * 100 + (win ? g.time * 5 + g.hearts * 50 : 0);
    $('msg').textContent = (win ? '\u{1F3C6} You found all the treasure! ' : '\u231B Game over. ') + 'Score: ' + score + ' - saving...';
    $('again').style.display = 'inline-block';
    $('msg').textContent = (win ? '\u{1F3C6} You found all the treasure! ' : 'Game over. ') + 'Score: ' + score + ' - ' + await saveScore('mystery-island', score);
  }
  function draw() {
    const now = Date.now();
    for (let y = 0; y < N; y++) for (let a = 0; a < N; a++) {
      const px = a * T, py = y * T, k = a + ',' + y;
      if (!g.seen.has(k)) { x.fillStyle = '#05060f'; x.fillRect(px, py, T, T); continue; }
      const t = g.m[y][a];
      x.fillStyle = t === 'W' ? `hsl(205,80%,${40 + 6 * Math.sin(now / 500 + a + y)}%)` : t === 'S' ? '#f4d58d' : '#6bbf59';
      x.fillRect(px, py, T, T);
      x.font = '24px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      if (t === 'T') x.fillText('\u{1F334}', px + T / 2, py + T / 2 + 2);
      if (t === 'R') x.fillText('\u{1FAA8}', px + T / 2, py + T / 2 + 2);
      if (Math.hypot(a - g.px, y - g.py) > SEE) { x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(px, py, T, T); }
    }
    const vis = (a, b) => Math.hypot(a - g.px, b - g.py) <= SEE;
    x.font = '24px serif';
    g.chests.forEach(ch => { if (!ch.got && vis(ch.x, ch.y)) x.fillText('\u{1F9F0}', ch.x * T + T / 2, ch.y * T + T / 2 + 2); });
    g.crabs.forEach(cr => { if (vis(cr.x, cr.y)) x.fillText('\u{1F980}', cr.x * T + T / 2, cr.y * T + T / 2 + 2); });
    if (!(now < g.inv && Math.floor(now / 120) % 2)) x.fillText('\u{1F3F4}\u200D\u2620\uFE0F', g.px * T + T / 2, g.py * T + T / 2 + 2);
    requestAnimationFrame(draw);
  }
  const KEY = {ArrowUp:[0,-1], w:[0,-1], W:[0,-1], ArrowDown:[0,1], s:[0,1], S:[0,1], ArrowLeft:[-1,0], a:[-1,0], A:[-1,0], ArrowRight:[1,0], d:[1,0], D:[1,0]};
  document.addEventListener('keydown', e => { if (Object.prototype.hasOwnProperty.call(KEY, e.key)) { e.preventDefault(); move(...KEY[e.key]); } });
  document.querySelectorAll('.pad button[data-d]').forEach(b => b.onclick = () => move(...b.dataset.d.split(',').map(Number)));
  $('again').onclick = start;
  start(); draw();
})();
