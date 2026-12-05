// NDS behaviour. No dependencies. Everything is opt-in through data attributes.
const root = document.documentElement;
const store = { get: (k) => { try { return localStorage.getItem('nds.' + k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem('nds.' + k, v); } catch { /* private mode */ } } };

export const PALETTES = ['oro', 'neb', 'ember', 'moss', 'citrus', 'rose', 'teal'];
export const SHAPES = ['cookie', 'sunny', 'flower', 'clover', 'burst', 'pebble', 'squircle'];

/* Theme */
let swTimer = 0;
function swap(fn) {
  root.classList.add('nds-switching'); fn();
  cancelAnimationFrame(swTimer);
  swTimer = requestAnimationFrame(() => { swTimer = requestAnimationFrame(() => root.classList.remove('nds-switching')); });
}
export function setPalette(p) { swap(() => { root.setAttribute('data-palette', p); store.set('palette', p); sync(); }); }
export function setTheme(t) { swap(() => { root.setAttribute('data-theme', t); store.set('theme', t); sync(); }); }
export function toggleTheme() { setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); }
export function setDensity(d) { swap(() => { root.setAttribute('data-density', d); store.set('density', d); sync(); }); }
function sync() {
  document.querySelectorAll('[data-palette-set]').forEach((b) => { const on = String(b.dataset.paletteSet === root.dataset.palette); b.setAttribute(b.classList.contains('menu-item') ? 'aria-checked' : 'aria-pressed', on); });
  document.querySelectorAll('[data-density-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.densitySet === root.dataset.density)));
  document.querySelectorAll('[data-theme-toggle] .ic').forEach((i) => { i.textContent = root.dataset.theme === 'dark' ? 'light_mode' : 'dark_mode'; });
  document.querySelectorAll('[data-readout]').forEach((el) => { el.textContent = getComputedStyle(root).getPropertyValue(el.dataset.readout).trim(); });
  document.dispatchEvent(new CustomEvent('nds:theme'));
}

/* Avatar: shape and tone from an FNV-1a hash of the name, the same on every screen */
export function hash(str) { let h = 0x811c9dc5; for (const c of str) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
export function avatar(el, name) {
  const h = hash(name);
  el.classList.add('avatar', 'shape', 'morph');
  el.dataset.shape = SHAPES[h % SHAPES.length];
  el.dataset.tone = String((h >> 3) % 3);
  if (!el.querySelector('img')) el.textContent = name.trim().charAt(0).toUpperCase();
}

/* Toast */
export function toast(message, { action, onAction, ms = 3600 } = {}) {
  let host = document.querySelector('.toasts');
  if (!host) { host = document.createElement('div'); host.className = 'toasts'; host.setAttribute('role', 'status'); document.body.append(host); }
  const t = document.createElement('div'); t.className = 'toast';
  const span = document.createElement('span'); span.textContent = message; t.append(span);
  if (action) { const b = document.createElement('button'); b.className = 'btn text'; b.textContent = action; b.onclick = () => { onAction?.(); dismiss(); }; t.append(b); }
  host.append(t);
  const dismiss = () => { t.classList.add('out'); setTimeout(() => t.remove(), 220); };
  setTimeout(dismiss, ms);
}

/* Dialog and sheet */
export function open(id) { const d = document.getElementById(id); if (d && !d.open) d.showModal(); return d; }
export function close(el) { (el.closest ? el.closest('dialog') : el)?.close(); }

/* Menu: positioned under its trigger, flipped when it would leave the viewport */
export function placeMenu(trigger, menu) {
  const r = trigger.getBoundingClientRect(), m = menu.getBoundingClientRect(), pad = 8;
  let left = Math.min(Math.max(pad, r.left), innerWidth - m.width - pad), top = r.bottom + 6;
  if (top + m.height > innerHeight - pad) { top = Math.max(pad, r.top - m.height - 6); menu.style.transformOrigin = 'bottom left'; } else menu.style.transformOrigin = 'top left';
  menu.style.left = left + 'px'; menu.style.top = top + 'px';
}

/* Sliding indicator for .switcher */
function moveIndicator(sw) {
  const on = sw.querySelector('[aria-selected="true"]'), ind = sw.querySelector('.ind');
  if (!on || !ind) return;
  ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`;
}

/* Wiring */
document.addEventListener('click', (e) => {
  const t = e.target instanceof Element ? e.target : null; if (!t) return;
  let el;
  if ((el = t.closest('[data-palette-set]'))) { setPalette(el.dataset.paletteSet); el.closest('.menu')?.hidePopover(); }
  else if ((el = t.closest('[data-density-set]'))) setDensity(el.dataset.densitySet);
  else if (t.closest('[data-theme-toggle]')) toggleTheme();
  else if ((el = t.closest('[data-open]'))) open(el.dataset.open);
  else if (t.closest('[data-close]')) close(t.closest('[data-close]'));
  else if ((el = t.closest('[data-toast]'))) toast(el.dataset.toast, { action: el.dataset.toastAction });
  else if ((el = t.closest('[data-copy]'))) { navigator.clipboard?.writeText(el.dataset.copy).then(() => toast('Copied')); }
  else if ((el = t.closest('[data-menu]'))) { const m = document.getElementById(el.dataset.menu); if (m) { m.showPopover(); placeMenu(el, m); } }
  else if ((el = t.closest('.menu-item')) && el.closest('.menu')) { if (el.hasAttribute('aria-checked')) { el.parentElement.querySelectorAll('[aria-checked]').forEach((s) => s.setAttribute('aria-checked', String(s === el))); } el.closest('.menu').hidePopover(); }
  else if ((el = t.closest('[data-toggle]'))) el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true'));
  else if ((el = t.closest('[data-single] > button, [data-single] > .chip'))) { el.parentElement.querySelectorAll(':scope > [aria-pressed], :scope > [aria-selected]').forEach((s) => { const k = s.hasAttribute('aria-selected') ? 'aria-selected' : 'aria-pressed'; s.setAttribute(k, String(s === el)); }); el.closest('.switcher') && moveIndicator(el.closest('.switcher')); document.dispatchEvent(new CustomEvent('nds:select', { detail: el })); }
});
document.addEventListener('input', (e) => { const s = e.target; if (s.matches?.('.slider')) s.style.setProperty('--v', ((s.value - s.min) / (s.max - s.min)) * 100 + '%'); });
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-avatar]').forEach((el) => avatar(el, el.dataset.avatar));
  document.querySelectorAll('.slider').forEach((s) => s.dispatchEvent(new Event('input', { bubbles: true })));
  document.querySelectorAll('.switcher').forEach(moveIndicator);
  addEventListener('resize', () => document.querySelectorAll('.switcher').forEach(moveIndicator));
  document.fonts?.ready.then(() => document.querySelectorAll('.switcher').forEach(moveIndicator));
  sync();
});
// Backdrop click: the backdrop reports the dialog as target, so compare the point with its box
document.addEventListener('mousedown', (e) => {
  const d = e.target; if (!(d instanceof HTMLDialogElement) || !d.open) return;
  const r = d.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
});
window.NDS = { setPalette, setTheme, toggleTheme, setDensity, avatar, toast, open, close, hash, PALETTES };

/* Dropdown: replaces <select class="select"> with a button and a listbox menu. Native select stays as the value store. */
export function dropdown(sel) {
  if (sel.dataset.ddReady) return; sel.dataset.ddReady = '1';
  const wrap = document.createElement('div'); wrap.className = 'dd'; sel.before(wrap); wrap.append(sel);
  sel.tabIndex = -1;
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = sel.className + ' dd-btn';
  btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
  if (sel.id) { btn.id = sel.id + '-btn'; document.querySelectorAll(`label[for="${sel.id}"]`).forEach((l) => l.setAttribute('for', btn.id)); }
  btn.innerHTML = '<span></span><span class="ic">expand_more</span>';
  wrap.append(btn);
  const menu = document.createElement('div'); menu.className = 'menu listbox'; menu.setAttribute('popover', ''); menu.setAttribute('role', 'listbox');
  document.body.append(menu);
  const label = () => { btn.firstChild.textContent = sel.selectedOptions[0]?.textContent ?? ''; menu.querySelectorAll('.menu-item').forEach((o) => o.setAttribute('aria-selected', String(o.dataset.value === sel.value))); };
  [...sel.options].forEach((o) => {
    const it = document.createElement('button'); it.type = 'button'; it.className = 'menu-item'; it.setAttribute('role', 'option'); it.dataset.value = o.value;
    it.innerHTML = `<span></span><span class="ic s chk">check</span>`; it.firstChild.textContent = o.textContent; it.disabled = o.disabled;
    it.onclick = () => { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); label(); menu.hidePopover(); btn.focus(); };
    menu.append(it);
  });
  const items = () => [...menu.querySelectorAll('.menu-item:not(:disabled)')];
  const show = () => { menu.style.minWidth = btn.offsetWidth + 'px'; menu.style.maxWidth = 'none'; menu.showPopover(); placeMenu(btn, menu); (menu.querySelector('[aria-selected="true"]') || items()[0])?.focus(); };
  btn.onclick = () => (menu.matches(':popover-open') ? menu.hidePopover() : show());
  btn.onkeydown = (e) => { if (['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); show(); } };
  menu.onkeydown = (e) => {
    const l = items(), i = l.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); l[(i + 1) % l.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); l[(i - 1 + l.length) % l.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); l[0].focus(); } else if (e.key === 'End') { e.preventDefault(); l.at(-1).focus(); }
  };
  menu.addEventListener('toggle', (e) => btn.setAttribute('aria-expanded', String(e.newState === 'open')));
  sel.addEventListener('change', label); label();
}
document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('select.select:not([data-native])').forEach(dropdown));
