(() => {
  const $ = id => document.getElementById(id);
  let s, timer, speed = 1, paused = false;
  const cap = () => s.houses * 3, idle = () => s.pop - s.f - s.w - s.m;
  function init() {
    clearInterval(timer);
    s = {day: 1, pop: 4, houses: 2, food: 20, wood: 20, gold: 5, f: 2, w: 1, m: 1, over: false, log: ['Welcome, chief! Grow the village to 20 villagers.']};
    paused = false; $('pause').textContent = 'Pause'; $('again').style.display = 'none'; $('result').textContent = '';
    timer = setInterval(day, 3000 / speed); render();
  }
  function note(t) { s.log.unshift('Day ' + s.day + ': ' + t); s.log = s.log.slice(0, 6); }
  function assign(k, d) {
    if (s.over) return;
    if (d > 0 && idle() <= 0) return; if (d < 0 && s[k] <= 0) return;
    s[k] += d; render();
  }
  function build() {
    if (s.over) return;
    if (s.wood < 15 || s.gold < 5) { note('Need 15 wood and 5 gold to build a house'); return render(); }
    s.wood -= 15; s.gold -= 5; s.houses++; note('\u{1F3E0} A new house was built (+3 space)'); render();
  }
  function day() {
    if (s.over || paused) return;
    s.day++;
    s.food += s.f * 3 - s.pop; s.wood += s.w * 3; s.gold += s.m * 2;
    if (s.food < 0) {
      s.food = 0; s.pop--;
      while (idle() < 0) { if (s.f > 0) s.f--; else if (s.w > 0) s.w--; else s.m--; }
      note('\u{1F622} A villager left - not enough food!');
    } else if (s.pop < cap() && s.food >= s.pop * 2 && Math.random() < .6) { s.pop++; note('\u{1F476} A new villager joined!'); }
    if (s.day % 7 === 0) {
      const e = Math.floor(Math.random() * 3);
      if (e === 0) { s.food = Math.max(0, s.food - 8); note('\u26C8\uFE0F A storm ruined some food (-8)'); }
      else if (e === 1) { s.gold += 6; note('\u{1F6D2} Traders visited (+6 gold)'); }
      else { s.food += 12; note('\u{1F33E} Bountiful harvest (+12 food)'); }
    }
    if (s.pop <= 0) return end(false);
    if (s.pop >= 20) return end(true);
    render();
  }
  async function end(win) {
    s.over = true; clearInterval(timer); render();
    const score = s.pop * 50 + s.houses * 20 + s.day * 5 + (win ? 500 : 0);
    $('again').style.display = 'inline-block';
    $('result').textContent = (win ? '\u{1F389} Your village thrives! ' : 'The adventure ends. ') + 'Score: ' + score + ' - ' + await saveScore('village-life-simulator', score);
  }
  function render() {
    $('day').textContent = s.day; $('pop').textContent = s.pop + '/' + cap();
    $('food').textContent = s.food; $('wood').textContent = s.wood; $('gold').textContent = s.gold;
    $('nf').textContent = s.f; $('nw').textContent = s.w; $('nm').textContent = s.m; $('idle').textContent = idle();
    $('town').textContent = '\u{1F3E0}'.repeat(s.houses) + '  ' + '\u{1F9D1}\u200D\u{1F33E}'.repeat(Math.min(s.pop, 24));
    $('log').innerHTML = s.log.map(l => '<div>' + l + '</div>').join('');
  }
  document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => assign(b.dataset.w, Number(b.dataset.d)));
  $('build').onclick = build;
  $('pause').onclick = () => { paused = !paused; $('pause').textContent = paused ? 'Resume' : 'Pause'; };
  $('speed').onclick = () => { speed = speed === 1 ? 2 : 1; $('speed').textContent = 'Speed x' + speed; clearInterval(timer); if (!s.over) timer = setInterval(day, 3000 / speed); };
  $('finish').onclick = () => { if (!s.over) end(false); };
  $('again').onclick = init;
  init();
})();
