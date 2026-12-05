// Juice 2 entry. Wires theme, flavor, nav, reveal and the pointer-lit materials.
import { $, $$, root, reduce, FLAVORS, RAMP, copy, toast, setTheme, setFlavor, syncUi, tooltips, copyClicks, indicator } from './core.js';
import { hydrateIcons } from './icons.js';
import { mountArt } from './art.js';

mountArt();

/* Flavor dock and the hero card */
const dock = $('#dock');
dock.insertAdjacentHTML('beforeend', FLAVORS.map(([k, n]) => `<button data-flavor="${k}" data-flavor-set="${k}" data-tip="${n}" aria-label="${n}" aria-pressed="false" data-citrus-mini></button>`).join(''));
import('./art.js').then(({ citrus }) => $$('[data-citrus-mini]').forEach((b, i) => { b.innerHTML = citrus({ id: 'd' + i, n: 8, detail: false }); }));
dock.addEventListener('click', (e) => { const b = e.target.closest('[data-flavor-set]'); if (b) setFlavor(b.dataset.flavorSet, e); });
const placeDock = indicator(dock, '[aria-pressed="true"]');

$('#hero-ramp').innerHTML = RAMP.map((n) => `<button style="background:var(--f-${n})" data-copy="var(--f-${n})" aria-label="f-${n}"></button>`).join('');
function readout() {
  const cs = getComputedStyle(root), h = cs.getPropertyValue('--h').trim(), c = cs.getPropertyValue('--c').trim();
  $('#hero-oklch').textContent = `oklch(.74 ${c} ${h})`;
}
$('#hero-copy').addEventListener('click', () => copy($('#hero-oklch').textContent));
document.addEventListener('flavorchange', () => { readout(); requestAnimationFrame(placeDock); });

/* Theme */
$('#theme').addEventListener('click', (e) => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', e));

/* Nav indicator and scroll spy */
const nav = $('.bar nav'), links = $$('a', nav), spy = new Map();
const placeNav = indicator(nav, '[aria-current="true"]');
const secs = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
const io = new IntersectionObserver((es) => {
  es.forEach((e) => spy.set(e.target.id, e.isIntersecting));
  const id = secs.find((s) => spy.get(s.id))?.id;
  links.forEach((a) => a.toggleAttribute('aria-current', false));
  links.forEach((a) => a.removeAttribute('aria-current'));
  const cur = links.find((a) => a.getAttribute('href') === '#' + id);
  if (cur) { cur.setAttribute('aria-current', 'true'); nav.scrollTo({ left: cur.offsetLeft - nav.clientWidth / 2 + cur.offsetWidth / 2, behavior: 'smooth' }); }
  placeNav();
}, { rootMargin: '-45% 0px -50% 0px' });
secs.forEach((s) => io.observe(s));

/* Reveal */
const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('[data-reveal]').forEach((el) => rv.observe(el));

/* Pointer light: foil tracks the pointer, stage sweep follows scroll */
$$('[data-foil]').forEach((el) => {
  el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); });
  el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', '50%'); el.style.setProperty('--my', '50%'); });
});
if (!reduce) { let t = false; addEventListener('scroll', () => { if (t) return; t = true; requestAnimationFrame(() => { root.style.setProperty('--sy', scrollY); t = false; }); }, { passive: true }); }

/* Misc */
$$('[data-toast]').forEach((b) => b.addEventListener('click', () => toast(b.dataset.toast)));
$('#copy-contract').addEventListener('click', async () => { try { const r = await fetch('JUICE2.md'); copy(await r.text(), 'Contract copied'); } catch { toast('Open JUICE2.md'); } });
hydrateIcons(); tooltips(); copyClicks(); syncUi(); readout();
document.fonts?.ready.then(() => { placeNav(); placeDock(); });

// Optional modules: each fails soft so one broken panel never takes the page down.
['lab', 'type', 'controls', 'motion', 'contract'].forEach((m) => import(`./${m}.js`).then((x) => x.default?.()).catch(() => {}));
