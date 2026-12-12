const Game = {
  W: 480, H: 640, FALL: 1.6, HIT_Y: 540, notes: [], start: 0, running: false,
  flash: [0, 0, 0, 0], judgeText: '', judgeT: 0, beatIdx: 0,
  COLORS: ['#ff4d6d', '#4dd2ff', '#7dff6b', '#ffd84d'], LABELS: ['D', 'F', 'J', 'K'],
  init() {
    this.c = document.getElementById('game'); this.c.width = this.W; this.c.height = this.H;
    this.x = this.c.getContext('2d'); this.notes = []; this.draw(0);
  },
  begin() {
    AudioM.init(); this.notes = Rhythm.makeChart(); Scoring.reset(); Combo.reset();
    this.start = performance.now(); this.running = true; this.beatIdx = 0;
    requestAnimationFrame(() => this.loop());
  },
  now() { return (performance.now() - this.start) / 1000; },
  press(l) {
    if (!this.running) return;
    this.flash[l] = 1; const t = this.now(); let best = null;
    for (const n of this.notes)
      if (n.lane === l && n.state === 0 && Math.abs(n.t - t) < 0.16 && (!best || Math.abs(n.t - t) < Math.abs(best.t - t))) best = n;
    if (best) {
      best.state = 1; const j = Scoring.judge(Math.abs(best.t - t)); Combo.hit(); Scoring.add(j, Combo.mult());
      AudioM.beep(Rhythm.PITCH[l], 0.12, 0.2); this.say(j);
    } else AudioM.beep(110, 0.05, 0.05, 'sawtooth');
  },
  say(t) { this.judgeText = t; this.judgeT = 1; },
  loop() {
    if (!this.running) return;
    const t = this.now(), spb = 60 / Rhythm.BPM;
    while (Rhythm.LEAD + this.beatIdx * spb <= t && this.beatIdx < 80) { AudioM.beep(this.beatIdx % 4 === 0 ? 200 : 150, 0.04, 0.07, 'sine'); this.beatIdx++; }
    for (const n of this.notes) if (n.state === 0 && t - n.t > 0.16) { n.state = 2; Combo.miss(); Scoring.addMiss(); this.say('MISS'); }
    this.draw(t); this.hud();
    const last = Math.max(...this.notes.map(n => n.t));
    if (t > last + 1.2) return this.finish();
    requestAnimationFrame(() => this.loop());
  },
  hud() {
    document.getElementById('score').textContent = Scoring.score;
    document.getElementById('combo').textContent = Combo.n;
  },
  finish() {
    this.running = false;
    localStorage.setItem('cv_dance_result', JSON.stringify(Scoring.summary()));
    location.href = '/games/dance-madness/results.html';
  },
  draw(t) {
    const x = this.x, LW = this.W / 4;
    x.fillStyle = '#0a0a18'; x.fillRect(0, 0, this.W, this.H);
    for (let i = 0; i < 4; i++) {
      x.fillStyle = this.COLORS[i] + '22'; x.fillRect(i * LW + 2, 0, LW - 4, this.H);
      if (this.flash[i] > 0) { x.fillStyle = this.COLORS[i] + Math.floor(this.flash[i] * 90).toString(16).padStart(2, '0'); x.fillRect(i * LW + 2, 0, LW - 4, this.H); this.flash[i] -= 0.08; }
    }
    x.strokeStyle = '#fff'; x.lineWidth = 4; x.shadowBlur = 14; x.shadowColor = '#fff';
    x.beginPath(); x.moveTo(0, this.HIT_Y); x.lineTo(this.W, this.HIT_Y); x.stroke(); x.shadowBlur = 0;
    for (const n of this.notes) {
      if (n.state === 1) continue;
      const y = this.HIT_Y * (1 - (n.t - t) / this.FALL);
      if (y < -30 || y > this.H + 30) continue;
      x.fillStyle = n.state === 2 ? '#555' : this.COLORS[n.lane];
      x.beginPath(); x.roundRect(n.lane * LW + 10, y - 16, LW - 20, 32, 10); x.fill();
    }
    x.font = 'bold 26px sans-serif'; x.textAlign = 'center'; x.fillStyle = '#fff';
    for (let i = 0; i < 4; i++) x.fillText(this.LABELS[i], i * LW + LW / 2, this.HIT_Y + 60);
    if (this.judgeT > 0) {
      x.globalAlpha = this.judgeT; x.font = 'bold 40px sans-serif';
      x.fillStyle = this.judgeText === 'PERFECT' ? '#ffd84d' : this.judgeText === 'GOOD' ? '#7dff6b' : '#ff4d6d';
      x.fillText(this.judgeText, this.W / 2, 220); x.globalAlpha = 1; this.judgeT -= 0.03;
    }
    if (Combo.n >= 3) { x.font = 'bold 28px sans-serif'; x.fillStyle = '#fff'; x.fillText(Combo.n + ' COMBO', this.W / 2, 270); }
  }
};
