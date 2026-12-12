async function submitAuth(kind, form) {
  const msg = document.getElementById('msg');
  const data = Object.fromEntries(new FormData(form));
  try {
    const res = await API.post('/auth/' + kind, data);
    Store.set('cv_token', res.token); Store.set('cv_user', res.user);
    location.href = '/dashboard.html';
  } catch (e) { msg.textContent = e.message; }
}
