document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('games').innerHTML = CV_GAMES.map(x =>
    `<div class="card"><div style="font-size:2.6rem">${x.icon}</div><h3>${x.name}</h3><p>${x.desc}</p><br><a class="btn" href="${x.url}">Play</a></div>`).join('');
});
