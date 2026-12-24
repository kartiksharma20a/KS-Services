// KS Services light/dark theme. Load in the <head> of every page.
(function () {
  var root = document.documentElement;
  var theme = 'light';
  try { theme = localStorage.getItem('ks-theme') || 'light'; } catch (e) {}
  root.dataset.theme = theme;

  var d = 'html[data-theme=dark] ';
  var style = document.createElement('style');
  style.textContent =
    'html[data-theme=dark]{color-scheme:dark;--ink:#f1edf9;--muted:#b9b2c9;--soft:#1d1830;--line:#352e4d;--white:#120f1d;--violet-dark:#c9a4f5}' +
    d + 'body{background:#120f1d;color:#f1edf9}' +
    d + '.btn:hover,' + d + '#backToTop:hover{background:#6d28c9;border-color:#6d28c9;color:#fff}' +
    d + '.btn.ghost:hover{background:#2b2443}' +
    d + '.services-box,' + d + '.ksn-bar,' + d + '.ksn-links,' + d + '.hero-badge{background:#1d1830;color:#f1edf9;border-color:#352e4d}' +
    d + '.ksn-logo,' + d + 'header a.brand,' + d + 'body>header>a{color:#c9a4f5}' +
    d + '.ksn-links a:hover,' + d + '.ksn-toggle{background:#2b2443;color:#c9a4f5}' +
    d + 'input,' + d + 'select,' + d + 'textarea,' + d + '.tabs button{background:#1d1830;color:#f1edf9;border-color:#352e4d}' +
    d + '#sub,' + d + '.links{color:#b9b2c9}' +
    d + '.link{color:#f1edf9}' +
    d + 'dd{border-color:#352e4d}' +
    '#themePick{display:flex;gap:10px;align-items:center;margin-top:18px}' +
    '#themePick strong{margin-right:auto}' +
    '#themePick button{padding:10px 18px;border:2px solid #8a2be2;border-radius:12px;background:transparent;color:inherit;font:inherit;cursor:pointer}' +
    '#themePick button[aria-pressed=true]{background:#8a2be2;color:#fff}';
  document.head.appendChild(style);

  // Adds the Light / Dark choice to the profile view
  document.addEventListener('DOMContentLoaded', function () {
    var profile = document.getElementById('profile');
    if (!profile) return;
    var box = document.createElement('div');
    box.id = 'themePick';
    box.innerHTML = '<strong>Theme</strong><button type="button" data-t="light">Light</button><button type="button" data-t="dark">Dark</button>';
    profile.appendChild(box);
    function mark() {
      box.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.t === root.dataset.theme);
      });
    }
    box.addEventListener('click', function (e) {
      var t = e.target.dataset.t;
      if (!t) return;
      root.dataset.theme = t;
      try { localStorage.setItem('ks-theme', t); } catch (err) {}
      mark();
    });
    mark();
  });
})();
