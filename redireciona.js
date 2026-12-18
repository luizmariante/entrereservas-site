// Leva o convite para o app. Aceita /convite/?t=TOKEN e, por compatibilidade, /convite/TOKEN.
(function () {
  var APP = 'https://entre-reservas--main.expo.app/';
  var t = new URLSearchParams(location.search).get('t');
  if (!t) { var m = location.pathname.match(/\/convite\/([A-Za-z0-9]+)/); if (m) t = m[1]; }
  if (t && /^[A-Za-z0-9]{32,128}$/.test(t)) {
    var destino = APP + '?convite=' + t;
    var a = document.getElementById('link');
    if (a) a.href = destino;
    location.replace(destino);
  }
})();
