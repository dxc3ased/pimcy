
(function () {
  const KEY = 'pimcy_config';
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; }
  }
  function iniciales(n) {
    const p = n.replace(/^(dr|dra)\.?\s+/i, '').trim().split(/\s+/).filter(Boolean);
    return ((p[0] || '')[0] || '') + ((p[1] || '')[0] || '');
  }
  function aplicar() {
    const d = load();
    const nombre = d.p1 && d.p1.nombre;
    const span = document.querySelector('.top > span');
    const av = document.querySelector('.top .av');
    if (nombre && span) span.textContent = nombre;
    if (av) {
      if (d.foto) {
        av.textContent = '';
        av.style.background = 'url(' + d.foto + ') center/cover';
      } else if (nombre) {
        av.textContent = iniciales(nombre).toUpperCase();
      }
    }
  }
  window.Perfil = { load, save, aplicar };
  document.addEventListener('DOMContentLoaded', aplicar);
})();