// Juice extras: gradient lab, menu popover, dialog. No dependencies.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const warm = (h) => Math.round(Math.max(6, Math.min(150, h)));   // Juice never goes blue or purple

/* Gradient lab */
const lab = $('#lab-view');
if (lab) {
  const state = { type: 'foil' };
  const val = (id) => +$('#' + id).value;
  const L = [.97, .66, .92, .5, .86, .42, .8, .36];
  const MESH = [[18, 18], [82, 22], [30, 90], [92, 88], [56, 50], [8, 70]];
  const build = () => {
    const h = val('lab-h'), n = val('lab-n'), a = val('lab-a'), c = val('lab-c') / 100;
    let css;
    if (state.type === 'foil' || state.type === 'chrome') {
      const cc = state.type === 'chrome' ? c * .05 : c;
      const stops = Array.from({ length: n + 1 }, (_, i) => `oklch(${L[i % 8]} ${(cc * (i % 2 ? 1 : .6)).toFixed(3)} ${warm(h + (i % 2 ? -8 : 6))}) ${Math.round((i / n) * 100)}%`);
      css = `linear-gradient(${a}deg, ${stops.join(', ')})`;
    } else if (state.type === 'mesh') {
      const layers = MESH.slice(0, Math.max(2, n)).map(([x, y], i) => `radial-gradient(at ${x}% ${y}%, oklch(${[.9, .78, .7, .84, .62, .92][i]} ${c.toFixed(3)} ${warm(h + [0, 34, -20, 56, 12, 80][i])}), transparent 56%)`);
      css = `${layers.join(', ')}, oklch(.68 ${(c * .9).toFixed(3)} ${warm(h)})`;
    } else {
      const k = n * 2, stops = Array.from({ length: k + 1 }, (_, i) => `oklch(${i === k ? L[0] : L[i % 8]} ${c.toFixed(3)} ${warm(h + (i % 3) * 10 - 8)}) ${Math.round((i / k) * 100)}%`);
      css = `conic-gradient(from ${a}deg at 50% 50%, ${stops.join(', ')})`;
    }
    lab.style.setProperty('--lab-bg', css);
    lab.style.setProperty('--lab-h', warm(h));
    $('#lab-code').textContent = `background: ${css};`;
    $('#lab-copy').dataset.copy = `background: ${css};`;
  };
  $('#lab-type').addEventListener('click', (e) => { const b = e.target.closest('button[data-type]'); if (!b) return; state.type = b.dataset.type; build(); });
  $$('#lab-ctl .slider').forEach((s) => s.addEventListener('input', build));
  $('#lab-gloss').addEventListener('click', () => setTimeout(() => lab.style.setProperty('--lab-gloss', $('#lab-gloss').getAttribute('aria-checked') === 'true' ? .5 : 0), 0));
  build();
}

/* Menu popover */
$$('[data-pop]').forEach((pop) => {
  const trig = $('[aria-haspopup]', pop), items = $$('[role="menuitem"]', pop);
  const set = (open) => { pop.toggleAttribute('data-open', open); trig.setAttribute('aria-expanded', String(open)); if (open) setTimeout(() => items[0]?.focus({ preventScroll: true }), 30); };
  trig.addEventListener('click', () => set(!pop.hasAttribute('data-open')));
  items.forEach((it, i) => {
    it.addEventListener('click', () => { set(false); trig.focus(); });
    it.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      else if (e.key === 'Escape') { set(false); trig.focus(); }
    });
  });
  document.addEventListener('pointerdown', (e) => { if (!pop.contains(e.target)) set(false); });
});

/* Dialog */
$$('[data-dialog-open]').forEach((b) => {
  const d = $('#' + b.dataset.dialogOpen); if (!d) return;
  const close = () => { d.removeAttribute('data-open'); b.focus({ preventScroll: true }); };
  b.addEventListener('click', () => { d.setAttribute('data-open', ''); setTimeout(() => $('button', d)?.focus({ preventScroll: true }), 40); });
  d.addEventListener('pointerdown', (e) => { if (e.target === d) close(); });
  $$('[data-dialog-close]', d).forEach((x) => x.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && d.hasAttribute('data-open')) close(); });
});
