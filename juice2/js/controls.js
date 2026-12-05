// Controls: toggles, chips, segmented, select, slider fill, dialog, pour.
import { $, $$, toast, indicator } from './core.js';
export default function () {
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[role=switch],[role=checkbox]');
    if (t && !t.hasAttribute('data-own')) t.setAttribute('aria-checked', String(t.getAttribute('aria-checked') !== 'true'));
    const c = e.target.closest('#chips .chip'); if (c) c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
  });
  const fill = (r) => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
  $$('.slider').forEach(fill);
  document.addEventListener('input', (e) => { if (e.target.matches('.slider')) fill(e.target); });
  const sw = $('#sweet'), so = $('#sweet-o'); sw?.addEventListener('input', () => { so.textContent = sw.value; });

  const seg = $('#seg'); if (seg) { const place = indicator(seg, '[aria-pressed="true"]'); seg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('button', seg).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); place(); }); document.fonts?.ready.then(place); }

  const sel = $('#sel'); if (sel) {
    const trig = $('.trigger', sel), open = (v) => { sel.classList.toggle('open', v); trig.setAttribute('aria-expanded', String(v)); };
    trig.addEventListener('click', () => open(!sel.classList.contains('open')));
    $$('.opt', sel).forEach((o) => o.addEventListener('click', () => { $$('.opt', sel).forEach((x) => x.setAttribute('aria-selected', String(x === o))); $('[data-val]', sel).textContent = o.firstChild.textContent; open(false); }));
    document.addEventListener('click', (e) => { if (!sel.contains(e.target)) open(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
  }

  const dlg = $('#dlg'); $('#dlg-open')?.addEventListener('click', () => dlg.showModal());
  dlg?.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  $('#toast-go')?.addEventListener('click', () => toast('Squeezed'));
  const pour = $('#pour'); $('#pour-go')?.addEventListener('click', () => { const v = 8 + Math.round(Math.random() * 92); pour.style.setProperty('--p', v + '%'); pour.setAttribute('aria-valuenow', v); });
}
