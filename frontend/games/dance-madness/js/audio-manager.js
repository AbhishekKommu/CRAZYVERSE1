const AudioM = {
  ctx: null,
  init() { this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); },
  beep(freq = 440, dur = .08, vol = .15, type = 'square') {
    if (!this.ctx) return;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq; g.gain.value = vol;
    o.connect(g); g.connect(this.ctx.destination); o.start();
    g.gain.exponentialRampToValueAtTime(.0001, this.ctx.currentTime + dur); o.stop(this.ctx.currentTime + dur);
  }
};
