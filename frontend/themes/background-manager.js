// Animated canvas background behind every page; particle style depends on the theme
const BG = {
  cv:null, c:null, parts:[], type:'stars', W:0, H:0,
  init() {
    this.cv = document.createElement('canvas'); this.cv.id = 'bgfx';
    document.body.prepend(this.cv); this.c = this.cv.getContext('2d');
    window.addEventListener('resize', () => this.resize()); this.resize();
    this.setTheme(ThemeManager.get());
    const loop = t => { this.frame(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  },
  resize() { this.W = this.cv.width = innerWidth; this.H = this.cv.height = innerHeight; this.fill(); },
  setTheme(slug) {
    const t = (window.CV_THEMES || []).find(x => x.slug === slug);
    this.type = t ? t.fx : 'stars'; this.fill();
  },
  fill() {
    const def = ParticleTypes[this.type]; if (!def) return;
    const n = innerWidth < 600 ? Math.ceil(def.n / 2) : def.n;
    this.parts = Array.from({length:n}, () => def.make(this.W, this.H));
  },
  frame(t) {
    const def = ParticleTypes[this.type]; if (!def) return;
    const a = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#0ff';
    this.c.clearRect(0, 0, this.W, this.H);
    for (const p of this.parts) {
      p.x += p.vx; p.y += p.vy;
      const m = p.r + 30;
      if (p.y > this.H + m) p.y = -m; if (p.y < -m) p.y = this.H + m;
      if (p.x > this.W + m) p.x = -m; if (p.x < -m) p.x = this.W + m;
      this.c.save(); def.draw(this.c, p, t, a); this.c.restore();
    }
  }
};
document.addEventListener('DOMContentLoaded', () => BG.init());
