// Type tester: Fraunces has four axes, all live here.
import { $, $$ } from './core.js';
export default function () {
  const spec = $('#spec'), abc = $('#spec-abc'); if (!spec) return;
  const st = { wght: 700, SOFT: 100, opsz: 144, WONK: 1 };
  const apply = () => { [spec, abc].forEach((el) => { el.style.fontWeight = st.wght; el.style.fontVariationSettings = `'SOFT' ${st.SOFT}, 'WONK' ${st.WONK}, 'opsz' ${st.opsz}`; }); };
  $$('[data-axis]').forEach((r) => r.addEventListener('input', () => { st[r.dataset.axis] = +r.value; r.nextElementSibling.textContent = r.value; apply(); }));
  const w = $('#ax-wonk'); w.addEventListener('click', () => { const on = w.getAttribute('aria-checked') !== 'true'; w.setAttribute('aria-checked', String(on)); st.WONK = on ? 1 : 0; w.nextElementSibling.textContent = on ? 'on' : 'off'; apply(); });
  apply();
}
