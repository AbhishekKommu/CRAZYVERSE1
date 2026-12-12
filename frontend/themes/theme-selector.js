// Theme picker: coloured theme cards (used in the navbar popup and on the Settings page)
function buildThemeGrid(container) {
  container.innerHTML = '';
  CV_THEMES.forEach(t => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'theme-card' + (t.slug === ThemeManager.get() ? ' active' : '');
    b.style.background = `linear-gradient(135deg, ${t.bg1}, ${t.bg2})`;
    b.innerHTML = `<span class="dot" style="background:${t.accent}"></span><span>${t.name}</span>`;
    b.onclick = () => {
      ThemeManager.set(t.slug);
      document.querySelectorAll('.theme-card').forEach(x => x.classList.toggle('active', x.textContent.trim() === t.name));
    };
    container.appendChild(b);
  });
}
function buildThemeSelector(container) {
  const wrap = document.createElement('div'); wrap.className = 'theme-picker';
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'theme-btn'; btn.textContent = '\u{1F3A8} Themes';
  const pop = document.createElement('div'); pop.className = 'theme-pop'; pop.hidden = true;
  buildThemeGrid(pop);
  btn.onclick = e => { e.stopPropagation(); pop.hidden = !pop.hidden; };
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) pop.hidden = true; });
  wrap.append(btn, pop); container.appendChild(wrap);
}
