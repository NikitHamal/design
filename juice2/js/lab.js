// Color: the flavor segments and the mesh lab. Positions and colors are real tokens, the CSS it copies is portable.
import { $, $$, root, RAMP, FLAVORS, copy, setFlavor, syncUi } from './core.js';

function flavors() {
  const host = $('#flavors'); if (!host) return;
  host.innerHTML = FLAVORS.map(([k, n]) => `<button class="fl" data-flavor="${k}" data-flavor-set="${k}" aria-pressed="false" aria-label="${n}"><span class="bands">${RAMP.map((r) => `<i style="background:var(--f-${r})"><span>${r}</span></i>`).join('')}</span><span class="nm">${n}</span><span class="vals" data-h="${k}"></span></button>`).join('');
  host.addEventListener('click', (e) => { const b = e.target.closest('.fl'); if (b) setFlavor(b.dataset.flavorSet, e); });
  const vals = () => $$('.fl .vals', host).forEach((v) => { const cs = getComputedStyle(v.parentElement); v.textContent = `h ${cs.getPropertyValue('--h').trim()}  c ${cs.getPropertyValue('--c').trim()}`; });
  vals(); document.addEventListener('flavorchange', vals); syncUi();
}

function mesh() {
  const stage = $('#lab-stage'); if (!stage) return;
  let pts = [{ x: 18, y: 24, c: '400' }, { x: 82, y: 16, c: '200' }, { x: 68, y: 86, c: '600' }, { x: 14, y: 82, c: '300' }];
  let sel = 0, soft = 62, grain = true, foil = false;
  const sw = $('#lab-sw'), code = $('#lab-code');
  stage.classList.add('grain');
  sw.innerHTML = RAMP.map((r) => `<button role="radio" aria-checked="false" data-r="${r}" style="background:var(--f-${r})" aria-label="${r}"></button>`).join('');
  stage.innerHTML = pts.map((_, i) => `<button class="hnd" role="radio" aria-checked="false" aria-label="Point ${i + 1}"></button>`).join('');
  const hs = $$('.hnd', stage);
  const FOIL = 'linear-gradient(115deg, transparent 30%, oklch(1 0 0 / .1) 37%, oklch(1 0 0 / .5) 40%, transparent 43%, oklch(1 0 0 / .2) 52%, transparent 60%)';
  const val = (r, real) => real ? getComputedStyle(root).getPropertyValue('--f-' + r).trim() : `var(--f-${r})`;
  const layers = (real) => [...(foil ? [FOIL] : []), ...pts.map((p) => `radial-gradient(circle at ${Math.round(p.x)}% ${Math.round(p.y)}%, ${val(p.c, real)} 0, transparent ${soft}%)`), val('800', real)];
  function paint() {
    stage.style.background = layers(false).join(',');
    stage.classList.toggle('grain', grain);
    hs.forEach((h, i) => { h.style.left = pts[i].x + '%'; h.style.top = pts[i].y + '%'; h.style.background = `var(--f-${pts[i].c})`; h.setAttribute('aria-checked', String(i === sel)); });
    $$('button', sw).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.r === pts[sel].c)));
    code.textContent = 'background:\n  ' + layers(true).join(',\n  ') + ';' + (grain ? '\n/* add the .grain overlay from base.css */' : '');
  }
  hs.forEach((h, i) => {
    h.addEventListener('pointerdown', (e) => { sel = i; h.setPointerCapture(e.pointerId); paint(); });
    h.addEventListener('pointermove', (e) => { if (!h.hasPointerCapture(e.pointerId)) return; const r = stage.getBoundingClientRect(); pts[i].x = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); pts[i].y = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100)); paint(); });
    h.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key]; if (!d) return; e.preventDefault(); sel = i; pts[i].x = Math.max(0, Math.min(100, pts[i].x + d[0])); pts[i].y = Math.max(0, Math.min(100, pts[i].y + d[1])); paint(); });
  });
  sw.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { pts[sel].c = b.dataset.r; paint(); } });
  $('#lab-soft').addEventListener('input', (e) => { soft = +e.target.value; paint(); });
  const tog = (id, fn) => { const b = $(id); b.addEventListener('click', () => { const on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(on)); fn(on); paint(); }); };
  tog('#lab-grain', (v) => { grain = v; }); tog('#lab-foil', (v) => { foil = v; });
  $('#lab-shuffle').addEventListener('click', () => { const pick = ['100', '200', '300', '400', '500', '600', '700']; pts = pts.map(() => ({ x: 8 + Math.random() * 84, y: 8 + Math.random() * 84, c: pick[Math.floor(Math.random() * pick.length)] })); paint(); });
  $('#lab-copy').addEventListener('click', () => copy(code.textContent, 'CSS copied'));
  document.addEventListener('flavorchange', paint);
  paint();
}

export default function () { flavors(); mesh(); }
