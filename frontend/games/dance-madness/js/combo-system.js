const Combo = {
  n: 0, max: 0,
  reset() { this.n = 0; this.max = 0; },
  hit() { this.n++; if (this.n > this.max) this.max = this.n; },
  miss() { this.n = 0; },
  mult() { return 1 + Math.floor(this.n / 10) * 0.5; }
};
