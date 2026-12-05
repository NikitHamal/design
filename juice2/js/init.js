// Runs in <head> before first paint, so theme and flavor never flash.
(function () {
  var d = document.documentElement, get = function (k) { try { return localStorage.getItem('nds.' + k); } catch (e) { return null; } };
  var saved = get('theme');
  d.setAttribute('data-theme', saved || (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  var fl = get('flavor'); d.setAttribute('data-flavor', ['blood', 'tangerine', 'lemon', 'lime', 'grapefruit', 'pomelo'].indexOf(fl) > -1 ? fl : 'blood');
  d.classList.add('js');
})();
