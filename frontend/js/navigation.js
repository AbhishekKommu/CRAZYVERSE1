function buildNav() {
  const el = document.getElementById('navbar'); if (!el) return;
  const user = Store.get('cv_user');
  el.className = 'top';
  el.innerHTML = '<a class="brand neon" href="/index.html">CRAZYVERSE</a>' +
    '<a href="/dashboard.html">Games</a><a href="/leaderboard.html">Leaderboard</a>' +
    '<a href="/achievements.html">Achievements</a><a href="/friends.html">Friends</a>' +
    (user ? `<a href="/profile.html">${user.username}</a><a href="#" id="logout">Logout</a>`
          : '<a href="/login.html">Login</a><a href="/register.html">Register</a>');
  buildThemeSelector(el);
  const lo = document.getElementById('logout');
  if (lo) lo.onclick = e => { e.preventDefault(); Store.del('cv_token'); Store.del('cv_user'); location.href = '/index.html'; };
}
document.addEventListener('DOMContentLoaded', buildNav);
