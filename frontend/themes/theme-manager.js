const ThemeManager = {
  get() { return localStorage.getItem('cv_theme') || 'neon-galaxy'; },
  set(slug) { localStorage.setItem('cv_theme', slug); document.body.dataset.theme = slug; if (window.BG && BG.cv) BG.setTheme(slug); },
  init() { document.body.dataset.theme = this.get(); }
};
ThemeManager.init = ThemeManager.init.bind(ThemeManager);
document.addEventListener('DOMContentLoaded', () => ThemeManager.init());
