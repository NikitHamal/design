// Runs in <head> before first paint: theme and flavor are applied before anything is drawn, so nothing flashes.
(function () {
  var d = document.documentElement, get = function (k) { try { return localStorage.getItem('nds.' + k); } catch (e) { return null; } };
  d.setAttribute('data-theme', get('theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  d.classList.add('js'); d.setAttribute('data-flavor', get('flavor') || 'tangerine');
})();
