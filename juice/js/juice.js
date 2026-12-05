// Juice behaviour. No dependencies. Theme, flavor, selects, composer, motion.
const root = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get: (k) => { try { return localStorage.getItem('nds.' + k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem('nds.' + k, v); } catch { /* private mode */ } } };
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const FLAVORS = { tangerine: 'Tangerine', mango: 'Mango', lime: 'Lime', strawberry: 'Strawberry', watermelon: 'Watermelon', peach: 'Peach' };
const RAMP = ['50', '100', '200', '300', '', '500', '600', '700', '800', '900'];

/* Render flavor-driven markup */
const orb = (f, s, cls = '') => `<span class="orb flat ${cls}" data-flavor="${f}" style="--s:${s}"></span>`;
$('#nav-flavors').innerHTML = Object.entries(FLAVORS).map(([k, v]) => `<button class="opt" role="option" aria-selected="false" data-value="${k}"><span class="lab" style="display:flex;align-items:center;gap:12px">${orb(k, '22px')}${v}</span><span class="ic chk">check</span></button>`).join('');
$('#dock').innerHTML = Object.entries(FLAVORS).map(([k, v]) => `<button class="pick" data-flavor="${k}" data-flavor-set="${k}" aria-pressed="false" aria-label="${v}"><span class="orb flat"></span></button>`).join('');
$('#flavor-grid').innerHTML = Object.entries(FLAVORS).map(([k, v], i) => `<button class="flavor-card sheen" data-flavor="${k}" data-flavor-set="${k}" aria-pressed="false" data-reveal style="--i:${i}"><span class="glow"></span>
  <span class="top"><span class="orb"></span><span class="tick"><span class="ic s fill">check</span></span></span>
  <span><span class="h3">${v}</span></span>
  <span class="swatches"><i style="background:var(--fruit-100)"></i><i style="background:var(--fruit-300)"></i><i style="background:var(--fruit)"></i><i style="background:var(--fruit-600)"></i><i style="background:var(--fruit-800)"></i></span></button>`).join('');
const grp = Object.entries(FLAVORS).map(([k, v], i) => `<span${i % 2 ? ' class="serif"' : ''}>${v}</span><span class="orb ${['', 'berry', 'leaf', 'sun', 'metal', 'chrome'][i]}" data-flavor="${k}"></span>`).join('');
$('#marquee').innerHTML = `<div class="grp">${grp}</div><div class="grp">${grp}</div>`;
$('#ramp').innerHTML = RAMP.map((n) => `<button class="sw ${['50', '100', '200', '300', ''].includes(n) ? '' : 'dk'}" style="background:var(--fruit${n ? '-' + n : ''})" data-copy="var(--fruit${n ? '-' + n : ''})">${n || 'base'}</button>`).join('');

/* Toast */
function toast(msg) {
  let host = $('.toasts'); if (!host) { host = document.createElement('div'); host.className = 'toasts'; host.setAttribute('role', 'status'); document.body.append(host); }
  const t = document.createElement('div'); t.className = 'toast glass rim';
  t.innerHTML = '<span class="orb metal flat" style="--s:22px"></span>'; const s = document.createElement('span'); s.textContent = msg; t.append(s); host.append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 260); }, 2600);
}

/* Theme and flavor: View Transition reveal from the pointer, plain swap as fallback. No transitions run during the swap. */
function swap(apply, origin) {
  const go = () => { root.classList.add('swap'); apply(); sync(); requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('swap'))); };
  if (!document.startViewTransition || reduce.matches) return go();
  if (origin) { root.style.setProperty('--tx', origin.x + 'px'); root.style.setProperty('--ty', origin.y + 'px'); }
  document.startViewTransition(go);
}
const originOf = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
function setFlavor(f, origin) { if (f === root.dataset.flavor) return; swap(() => { root.dataset.flavor = f; store.set('flavor', f); }, origin); }
function setTheme(t, origin) { swap(() => { root.dataset.theme = t; store.set('theme', t); }, origin); }
function sync() {
  const f = root.dataset.flavor;
  $$('[data-flavor-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.flavorSet === f)));
  $$('[data-theme-toggle] .ic').forEach((i) => { i.textContent = root.dataset.theme === 'dark' ? 'light_mode' : 'dark_mode'; });
  $$('[data-flavor-name]').forEach((e) => { e.textContent = FLAVORS[f]; });
  const sel = $('.select[data-select="flavor"]'); if (sel) choose(sel, $(`.opt[data-value="${f}"]`, sel), false);
  const o = $('[data-flavor-orb]'); if (o) o.dataset.flavor = f;
  $$('[data-seg]').forEach(placeInd);
}

/* Selects: field trigger, glass listbox, keyboard */
function choose(sel, opt, emit = true) {
  if (!opt) return;
  $$('.opt', sel).forEach((o) => o.setAttribute('aria-selected', String(o === opt)));
  const lab = $('[data-label]', sel); const src = $('.lab', opt);
  if (lab && src) { lab.innerHTML = sel.dataset.select === 'flavor' ? FLAVORS[opt.dataset.value] : src.innerHTML; }
  if (emit) sel.dispatchEvent(new CustomEvent('choose', { detail: opt.dataset.value, bubbles: true }));
}
const closeAll = (except) => $$('.select[data-open]').forEach((s) => { if (s !== except) { s.removeAttribute('data-open'); $('.trigger', s).setAttribute('aria-expanded', 'false'); } });
$$('.select[data-select]').forEach((sel) => {
  const trig = $('.trigger', sel), opts = $$('.opt', sel);
  const close = (focus) => { sel.removeAttribute('data-open'); trig.setAttribute('aria-expanded', 'false'); if (focus) trig.focus(); };
  const open = () => { closeAll(sel); sel.setAttribute('data-open', ''); trig.setAttribute('aria-expanded', 'true'); setTimeout(() => ($('[aria-selected="true"]', sel) || opts[0]).focus({ preventScroll: true }), 30); };
  trig.addEventListener('click', () => (sel.hasAttribute('data-open') ? close() : open()));
  trig.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
  opts.forEach((o, i) => {
    o.addEventListener('click', () => { choose(sel, o); close(true); });
    o.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); }
      else if (e.key === 'Tab') close();
    });
  });
});
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.select')) closeAll(); });
$('.select[data-select="flavor"]').addEventListener('choose', (e) => setFlavor(e.detail, originOf($('.select[data-select="flavor"] .trigger'))));

/* Segmented control */
function placeInd(seg) { const on = $('[aria-selected="true"]', seg), ind = $('.ind', seg); if (!on || !ind) return; ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`; }
$$('[data-seg]').forEach((seg) => {
  $$('button', seg).forEach((b) => b.addEventListener('click', () => { $$('button', seg).forEach((x) => x.setAttribute('aria-selected', String(x === b))); placeInd(seg); }));
  placeInd(seg); document.fonts?.ready.then(() => placeInd(seg)); new ResizeObserver(() => placeInd(seg)).observe(seg);
});

/* Delegated clicks */
document.addEventListener('click', (e) => {
  const t = e.target instanceof Element ? e.target : null; if (!t) return;
  let el;
  if ((el = t.closest('[data-theme-toggle]'))) setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', originOf(el));
  else if ((el = t.closest('[data-flavor-set]'))) setFlavor(el.dataset.flavorSet, { x: e.clientX, y: e.clientY });
  else if ((el = t.closest('[data-toggle]'))) el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true'));
  else if ((el = t.closest('.switch'))) el.setAttribute('aria-checked', String(el.getAttribute('aria-checked') !== 'true'));
  else if ((el = t.closest('[data-toast]'))) toast(el.dataset.toast);
  else if ((el = t.closest('[data-copy]'))) { navigator.clipboard?.writeText(el.dataset.copy).catch(() => {}); toast('Copied ' + (el.dataset.copyLabel || el.dataset.copy)); }
  else if ((el = t.closest('.dock button'))) { $$('button', el.parentElement).forEach((b) => b.toggleAttribute('aria-current', b === el)); if (el.hasAttribute('aria-current')) el.setAttribute('aria-current', 'page'); }
});

/* Slider */
$$('.slider').forEach((s) => { const out = s.closest('.stack')?.querySelector('[data-out]'); const f = () => { s.style.setProperty('--p', ((s.value - s.min) / (s.max - s.min)) * 100 + '%'); if (out) out.textContent = s.value; }; s.addEventListener('input', f); f(); });

/* Composer */
const comp = $('[data-composer]');
if (comp) {
  const ta = $('textarea', comp), thread = $('[data-thread]'), files = $('[data-files]');
  const fit = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 200) + 'px'; comp.toggleAttribute('data-empty', !ta.value.trim()); };
  const bubble = (cls, text) => { const b = document.createElement('div'); b.className = 'bubble ' + cls; if (text) b.textContent = text; thread.append(b); thread.scrollTo({ top: thread.scrollHeight, behavior: 'smooth' }); return b; };
  const replies = ['Done. Three options, shortest first.', 'Here is a tighter version. One idea per line.', 'Pressed. Want it warmer or sharper?'];
  let n = 0;
  const send = () => {
    const v = ta.value.trim(); if (!v) return;
    bubble('me', v); ta.value = ''; fit(); files.innerHTML = '';
    const wait = bubble('ai'); wait.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    setTimeout(() => { wait.textContent = replies[n++ % replies.length]; }, reduce.matches ? 100 : 1300);
  };
  ta.addEventListener('input', fit); ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
  $('[data-send]', comp).addEventListener('click', send);
  $('[data-attach]', comp).addEventListener('click', () => {
    const c = document.createElement('span'); c.className = 'chip on'; c.innerHTML = '<span class="ic">description</span>brief.pdf<button class="ic" aria-label="Remove" style="margin-left:2px">close</button>';
    $('button', c).onclick = () => c.remove(); files.append(c);
  });
  $$('[data-suggest]').forEach((b) => b.addEventListener('click', () => { ta.value = b.textContent; fit(); ta.focus(); }));
  fit();
}

/* Pointer light on cards */
document.addEventListener('pointermove', (e) => {
  const c = e.target instanceof Element ? e.target.closest('.sheen') : null; if (!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%'); c.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
});

/* Hero parallax and phone tilt */
const hero = $('#hero');
if (hero && !reduce.matches) {
  hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5) * 2); hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5) * 2); });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); });
  $$('[data-tilt]').forEach((p) => {
    p.addEventListener('pointermove', (e) => { const r = p.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; p.style.transform = `perspective(1100px) rotateY(${x * 9}deg) rotateX(${-y * 7}deg)`; });
    p.addEventListener('pointerleave', () => { p.style.transform = ''; });
  });
}

/* Reveal on scroll */
const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal]').forEach((el) => io.observe(el));

/* Spring demo */
let sp = false; $('#spring-btn')?.addEventListener('click', () => { sp = !sp; $('#spring-orb').style.translate = sp ? '180px 0' : '0 0'; });

sync();
