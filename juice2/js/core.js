// Shared helpers: selectors, storage, copy, toast, tooltip, flavor and theme state.
import { ic } from './icons.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const root = document.documentElement;
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const store = {
  get: (k) => { try { return localStorage.getItem('nds.' + k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem('nds.' + k, v); } catch { /* private mode */ } },
};
export const FLAVORS = [['blood', 'Blood orange'], ['tangerine', 'Tangerine'], ['lemon', 'Lemon'], ['lime', 'Lime'], ['grapefruit', 'Grapefruit'], ['pomelo', 'Pomelo']];
export const RAMP = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];

export function toast(msg) {
  let host = $('.toasts');
  if (!host) { host = document.createElement('div'); host.className = 'toasts'; host.setAttribute('role', 'status'); document.body.append(host); }
  const t = document.createElement('div');
  t.className = 'toast glass';
  t.innerHTML = `<span class="dot gel">${ic('check', 13, 2.6)}</span><span>${msg}</span>`;
  host.append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 1900);
}

export async function copy(text, label = 'Copied') {
  try { await navigator.clipboard.writeText(text); } catch {
    const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); document.execCommand('copy'); a.remove();
  }
  toast(label);
}

/* Theme and flavor. A swap runs inside a View Transition so the new state grows from the pointer. */
function swap(fn, ev) {
  if (!document.startViewTransition || reduce) { root.classList.add('swap'); fn(); requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('swap'))); return; }
  const x = ev?.clientX ?? innerWidth / 2, y = ev?.clientY ?? innerHeight / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(fn);
  vt.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.2,0,0,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
}
export function setTheme(t, ev) { swap(() => { root.setAttribute('data-theme', t); store.set('theme', t); syncUi(); }, ev); }
export function setFlavor(f, ev) { swap(() => { root.setAttribute('data-flavor', f); store.set('flavor', f); syncUi(); }, ev); }
export function syncUi() {
  const f = root.getAttribute('data-flavor'), dark = root.getAttribute('data-theme') === 'dark';
  $$('[data-flavor-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.flavorSet === f)));
  $$('[data-theme-ic]').forEach((e) => { e.innerHTML = ic(dark ? 'sun' : 'moon', 19); });
  $$('.select[data-flavor-select]').forEach((s) => $$('.opt', s).forEach((o) => o.setAttribute('aria-selected', String(o.dataset.value === f))));
  const name = FLAVORS.find((x) => x[0] === f)?.[1]; $$('[data-flavor-name]').forEach((e) => { e.textContent = name; });
  document.dispatchEvent(new CustomEvent('flavorchange', { detail: f }));
}

/* Tooltip: one node follows the pointer target */
export function tooltips() {
  const tip = document.createElement('div'); tip.className = 'tip'; tip.setAttribute('role', 'tooltip'); document.body.append(tip);
  let cur = null;
  const show = (el) => { cur = el; tip.textContent = el.dataset.tip; const r = el.getBoundingClientRect(); tip.classList.add('on'); const w = tip.offsetWidth; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; tip.style.top = (r.top > 60 ? r.top - tip.offsetHeight - 10 : r.bottom + 10) + 'px'; };
  document.addEventListener('pointerover', (e) => { const el = e.target.closest?.('[data-tip]'); if (el && el !== cur) show(el); else if (!el) { cur = null; tip.classList.remove('on'); } });
  document.addEventListener('focusin', (e) => { const el = e.target.closest?.('[data-tip]'); if (el) show(el); });
  document.addEventListener('focusout', () => { cur = null; tip.classList.remove('on'); });
  addEventListener('scroll', () => { cur = null; tip.classList.remove('on'); }, { passive: true });
}

/* Click to copy any [data-copy] */
export function copyClicks() {
  document.addEventListener('click', (e) => { const el = e.target.closest('[data-copy]'); if (el) copy(el.dataset.copy, el.dataset.label || 'Copied ' + el.dataset.copy.slice(0, 28)); });
}

/* Sliding indicator under a set of buttons */
export function indicator(host, sel = '[aria-pressed="true"],[aria-selected="true"],[aria-current="true"]') {
  const ind = host.querySelector('.ind'); if (!ind) return () => {};
  const place = () => { const a = host.querySelector(sel); if (!a) { ind.style.width = '0'; return; } ind.style.width = a.offsetWidth + 'px'; ind.style.translate = a.offsetLeft + 'px 0'; };
  new ResizeObserver(place).observe(host); place(); return place;
}
