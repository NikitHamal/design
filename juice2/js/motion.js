// Motion: the three easings plotted from their real definitions, played with the real tokens.
import { $, $$, copy } from './core.js';
import { ic } from './icons.js';
import { citrus } from './art.js';
import { FLAVORS } from './core.js';

const bez = (x1, y1, x2, y2) => (t) => {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  let lo = 0, hi = 1, u = t; for (let i = 0; i < 28; i++) { u = (lo + hi) / 2; const x = ((ax * u + bx) * u + cx) * u; if (x < t) lo = u; else hi = u; }
  return ((ay * u + by) * u + cy) * u;
};
const SPRING = [[0, 0], [.04, .22], [.09, .62], [.15, .96], [.2, 1.1], [.24, 1.13], [.3, 1.08], [.38, 1.02], [.46, .99], [.6, 1], [1, 1]];
const lin = (pts) => (t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * (t - x0) / (x1 - x0); } return 1; };
const CURVES = [
  { name: 'Standard', token: '--std', css: 'var(--std)', f: bez(.2, 0, 0, 1), dur: '.5s' },
  { name: 'Emphasized', token: '--emph', css: 'var(--emph)', f: bez(.05, .7, .1, 1), dur: '.9s' },
  { name: 'Spring', token: '--spring', css: 'var(--spring)', f: lin(SPRING), dur: '1s' },
];

export default function () {
  const host = $('#curves'); if (!host) return;
  host.innerHTML = CURVES.map((c, i) => {
    const pts = Array.from({ length: 61 }, (_, k) => { const t = k / 60; return `${(8 + t * 184).toFixed(1)},${(82 - c.f(t) * 62).toFixed(1)}`; }).join(' ');
    return `<div class="curve glass" style="--ease:${c.css};--dur:${c.dur}">
      <div class="hd"><span class="t-label">${c.name}</span><button class="chip" data-copy="${c.css}" data-label="Copied ${c.token}"><span class="mono">${c.token}</span></button></div>
      <svg class="plot" viewBox="0 0 200 100" aria-hidden="true"><line x1="8" y1="82" x2="192" y2="82" stroke="var(--line-2)" stroke-dasharray="3 4"/><line x1="8" y1="20" x2="192" y2="20" stroke="var(--line-2)" stroke-dasharray="3 4"/><polyline points="${pts}" fill="none" stroke="url(#cg${i})" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="cg${i}" x1="0" x2="1"><stop offset="0" style="stop-color:var(--f-200)"/><stop offset="1" style="stop-color:var(--f-500)"/></linearGradient></defs></svg>
      <div class="track"><span class="cap gel"></span></div>
      <button class="btn glass sm play" style="justify-self:start">${ic('play', 15)}Play</button></div>`;
  }).join('');
  $$('.curve', host).forEach((card) => {
    const track = $('.track', card), set = () => card.style.setProperty('--w', track.clientWidth + 'px');
    set(); new ResizeObserver(set).observe(track);
    $('.play', card).addEventListener('click', () => card.classList.toggle('go'));
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setTimeout(() => $$('.curve', host).forEach((c, i) => setTimeout(() => c.classList.add('go'), i * 140)), 500); io.disconnect(); } }), { threshold: .5 });
  io.observe(host);

  const stg = $('#stg'); stg.innerHTML = FLAVORS.map(([k], i) => `<span data-flavor="${k}" style="--k:${i}">${citrus({ id: 's' + i, n: 8, sacs: 18, seed: 5 + i })}</span>`).join('');
  const play = () => { stg.classList.add('hide'); void stg.offsetWidth; stg.classList.remove('hide'); };
  $('#stg-go').addEventListener('click', play);
  const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { play(); io2.disconnect(); } }), { threshold: .6 }); io2.observe(stg);
}
