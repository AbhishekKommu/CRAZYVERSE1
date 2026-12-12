(() => {
  const stage = document.getElementById('stage'), hud = document.getElementById('hud');
  const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  let total = 0, timers = [];
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
  const every = (fn, ms) => { const id = setInterval(fn, ms); timers.push(id); return id; };
  const clear = () => { timers.forEach(id => { clearTimeout(id); clearInterval(id); }); timers = []; };
  const setHud = (pts, extra) => hud.textContent = 'Total: ' + total + (pts != null ? '  |  This round: ' + pts : '') + (extra ? '  |  ' + extra : '');
  const card = html => stage.innerHTML = '<div class="card glass" style="text-align:center;max-width:520px;margin:1rem auto">' + html + '</div>';

  const rounds = [
    {title: '\u{1F3AF} Target Tap', text: 'Tap as many targets as you can in 10 seconds. Each hit = 10 points.', run(finish) {
      stage.innerHTML = '<div class="field" id="field"></div>';
      const f = document.getElementById('field'); let pts = 0, left = 10; setHud(pts, left + 's');
      every(() => {
        const t = document.createElement('button'); t.className = 'target'; t.textContent = '\u{1F3AF}';
        t.style.left = rnd(0, Math.max(0, f.clientWidth - 56)) + 'px'; t.style.top = rnd(0, Math.max(0, f.clientHeight - 56)) + 'px';
        t.onpointerdown = () => { pts += 10; t.remove(); setHud(pts, left + 's'); };
        f.appendChild(t); later(() => t.remove(), 1100);
      }, 650);
      every(() => { left--; setHud(pts, left + 's'); if (left <= 0) { clear(); finish(pts); } }, 1000);
    }},
    {title: '\u26A1 Reaction Test', text: '3 tries. Wait for the box to turn green, then tap as fast as you can. Tapping early = 0 points.', run(finish) {
      let i = 0, pts = 0;
      const attempt = () => {
        if (i >= 3) return finish(pts);
        i++; stage.innerHTML = '<button class="react wait" id="rb">Wait for green...</button>';
        const b = document.getElementById('rb'); let state = 'wait', st = 0; setHud(pts, 'Try ' + i + '/3');
        b.onpointerdown = () => {
          if (state === 'wait') { state = 'done'; clear(); b.textContent = 'Too early! +0'; later(attempt, 1200); }
          else if (state === 'go') { state = 'done'; const ms = Math.round(performance.now() - st), p = Math.max(0, Math.round(200 - ms / 3)); pts += p; b.textContent = ms + ' ms  \u2192  +' + p; setHud(pts, 'Try ' + i + '/3'); later(attempt, 1300); }
        };
        later(() => { state = 'go'; b.className = 'react go'; b.textContent = 'TAP NOW!'; st = performance.now(); }, rnd(1000, 3000));
      };
      attempt();
    }},
    {title: '\u{1F9EE} Math Blitz', text: 'Solve as many sums as you can in 20 seconds. Type the answer and press Enter. Each correct answer = 20 points.', run(finish) {
      let pts = 0, left = 20, q;
      card('<h2 id="q" class="big"></h2><input id="ans" type="number" placeholder="Answer + Enter" autofocus>');
      const ans = document.getElementById('ans');
      const newQ = () => { const a = rnd(2, 12), b = rnd(2, 12), op = ['+', '-', '\u00D7'][rnd(0, 2)];
        q = {ans: op === '+' ? a + b : op === '-' ? a - b : a * b}; document.getElementById('q').textContent = a + ' ' + op + ' ' + b + ' = ?'; };
      newQ(); ans.focus(); setHud(pts, left + 's');
      ans.onkeydown = e => { if (e.key === 'Enter') { if (Number(ans.value) === q.ans && ans.value !== '') { pts += 20; } ans.value = ''; newQ(); setHud(pts, left + 's'); } };
      every(() => { left--; setHud(pts, left + 's'); if (left <= 0) { clear(); finish(pts); } }, 1000);
    }}
  ];
  function play(i) {
    clear();
    if (i >= rounds.length) return final();
    const r = rounds[i]; setHud();
    card('<h2>Round ' + (i + 1) + ': ' + r.title + '</h2><p style="margin:.6rem 0 1rem">' + r.text + '</p><button class="btn" id="go">Start</button>');
    document.getElementById('go').onclick = () => r.run(pts => { total += pts; setHud();
      card('<h2>Round ' + (i + 1) + ' done!</h2><p class="big">+' + pts + '</p><br><button class="btn" id="next">' + (i + 1 < rounds.length ? 'Next round' : 'See final score') + '</button>');
      document.getElementById('next').onclick = () => play(i + 1); });
  }
  async function final() {
    card('<h2>\u{1F3C6} Final score</h2><p class="big">' + total + '</p><p class="msg" id="st">Saving...</p><br><button class="btn" id="again">Play again</button>');
    document.getElementById('again').onclick = () => location.reload();
    document.getElementById('st').textContent = await saveScore('fun-challenge-arena', total);
  }
  play(0);
})();
