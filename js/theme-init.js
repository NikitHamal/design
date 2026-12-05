// Runs in <head> before paint: applies saved palette, mode and density so there is no flash.
(function () {
  var d = document.documentElement, s = window.localStorage, get = function (k) { try { return s.getItem('nds.' + k); } catch (e) { return null; } };
  var palette = get('palette') || d.getAttribute('data-palette') || 'oro';
  var theme = get('theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  d.setAttribute('data-palette', palette);
  d.setAttribute('data-theme', theme);
  d.setAttribute('data-density', get('density') || 'compact');
})();
