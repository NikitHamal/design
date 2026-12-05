// Juice fruit: inline SVG illustrations, lit from the top left. Every <i data-fruit="name"> is replaced with a drawing.
// Fixed fruit keep their own colour; slices and drops follow the active flavor through CSS variables.
let n = 0;
const rad = (d) => (d * Math.PI) / 180;

function strawberry() {
  const k = 'sb' + n++;
  const body = 'M100 212C42 192 6 134 12 84 17 44 52 26 100 40 148 26 183 44 188 84 194 134 158 192 100 212Z';
  let seeds = '';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const x = 24 + c * 24 + (r % 2) * 12, y = 66 + r * 19;
      const a = (x - 100) * 0.3;
      seeds += `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse cx="1.2" cy="2.4" rx="3.4" ry="5.4" fill="#5b0a18" opacity=".5"/><ellipse rx="3.2" ry="5.2" fill="url(#${k}s)"/></g>`;
    }
  }
  const leaves = [-80, -40, 0, 40, 80, 20, -20].map((a, i) => `<path transform="rotate(${a} 100 46)" d="M100 48C92 26 72 16 50 24 62 40 82 50 100 48Z" fill="url(#${k}l)" opacity="${i > 4 ? .85 : 1}"/>`).join('');
  return `<svg viewBox="0 0 200 224" aria-hidden="true"><defs>
    <radialGradient id="${k}b" cx=".34" cy=".3" r=".85"><stop offset="0" stop-color="#ff9d92"/><stop offset=".3" stop-color="#f23a45"/><stop offset=".72" stop-color="#c3112b"/><stop offset="1" stop-color="#7a0a1e"/></radialGradient>
    <radialGradient id="${k}r" cx=".72" cy=".9" r=".6"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
    <linearGradient id="${k}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3bf"/><stop offset="1" stop-color="#e0a93b"/></linearGradient>
    <linearGradient id="${k}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9af06a"/><stop offset=".6" stop-color="#2fa64a"/><stop offset="1" stop-color="#14612e"/></linearGradient>
    <clipPath id="${k}c"><path d="${body}"/></clipPath><filter id="${k}f"><feGaussianBlur stdDeviation="7"/></filter></defs>
    <path d="${body}" fill="url(#${k}b)"/><g clip-path="url(#${k}c)">${seeds}<rect width="200" height="224" fill="url(#${k}r)"/>
    <ellipse cx="62" cy="76" rx="26" ry="42" transform="rotate(24 62 76)" fill="#fff" opacity=".5" filter="url(#${k}f)"/></g>
    <ellipse cx="54" cy="70" rx="7" ry="15" transform="rotate(26 54 70)" fill="#fff" opacity=".9"/>${leaves}<path d="M98 44C98 30 100 20 106 10" stroke="#2c8a3e" stroke-width="7" stroke-linecap="round" fill="none"/></svg>`;
}

function cherries() {
  const k = 'ch' + n++;
  const cherry = (cx, cy, r, id) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${k}b)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${k}r)"/>
    <ellipse cx="${cx + 2}" cy="${cy - r + 8}" rx="${r * .26}" ry="${r * .1}" fill="#4a0412" opacity=".55"/>
    <ellipse cx="${cx - r * .38}" cy="${cy - r * .38}" rx="${r * .16}" ry="${r * .27}" transform="rotate(38 ${cx - r * .38} ${cy - r * .38})" fill="#fff" opacity=".92"/>
    <ellipse cx="${cx - r * .1}" cy="${cy - r * .2}" rx="${r * .5}" ry="${r * .3}" fill="#fff" opacity=".18" filter="url(#${k}f)"/>`;
  return `<svg viewBox="0 0 240 240" aria-hidden="true"><defs>
    <radialGradient id="${k}b" cx=".34" cy=".3" r=".9"><stop offset="0" stop-color="#ff8f84"/><stop offset=".34" stop-color="#e21c3b"/><stop offset=".75" stop-color="#9c0c27"/><stop offset="1" stop-color="#4f0412"/></radialGradient>
    <radialGradient id="${k}r" cx=".76" cy=".92" r=".55"><stop offset="0" stop-color="#ff6a4d" stop-opacity=".7"/><stop offset="1" stop-color="#ff6a4d" stop-opacity="0"/></radialGradient>
    <linearGradient id="${k}t" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6b4a1e"/><stop offset="1" stop-color="#3d8a3a"/></linearGradient>
    <linearGradient id="${k}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6f272"/><stop offset="1" stop-color="#1c7a38"/></linearGradient>
    <filter id="${k}f"><feGaussianBlur stdDeviation="4"/></filter></defs>
    <path d="M72 118C84 78 112 40 138 18M170 98C164 66 152 40 138 18" stroke="url(#${k}t)" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M138 20C158 4 190 6 206 22 186 34 156 36 138 20Z" fill="url(#${k}l)"/><path d="M142 22C164 18 184 20 200 22" stroke="#e9ffd0" stroke-opacity=".6" stroke-width="1.5" fill="none"/>
    ${cherry(70, 172, 58)}${cherry(170, 150, 54)}</svg>`;
}

function wedge() {
  const k = 'wm' + n++;
  const half = (r) => `M${120 - r} 18A${r} ${r} 0 0 0 ${120 + r} 18Z`;
  const seeds = [[78, 52, -20], [120, 66, 6], [162, 52, 20], [100, 92, -10], [142, 90, 12], [120, 40, 0]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0-8C5-2 5 4 0 8-5 4-5-2 0-8Z" fill="#1d1210"/><path d="M-1.4-4C0-1 0 2-1.4 4" stroke="#fff" stroke-opacity=".5" fill="none"/></g>`).join('');
  return `<svg viewBox="0 0 240 142" aria-hidden="true"><defs>
    <linearGradient id="${k}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fe86a"/><stop offset=".5" stop-color="#2f9a3f"/><stop offset="1" stop-color="#14592c"/></linearGradient>
    <radialGradient id="${k}f" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ff9a8c"/><stop offset=".45" stop-color="#ff3d52"/><stop offset="1" stop-color="#c4122f"/></radialGradient>
    <linearGradient id="${k}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path d="${half(112)}" fill="url(#${k}g)"/><path d="${half(100)}" fill="#f4ffdc"/><path d="${half(94)}" fill="url(#${k}f)"/><path d="${half(94)}" fill="url(#${k}s)"/>${seeds}
    <path d="M14 18A106 106 0 0 0 56 108" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
}

function drop() {
  const k = 'dr' + n++;
  return `<svg viewBox="0 0 40 52" aria-hidden="true"><defs><radialGradient id="${k}" cx=".38" cy=".6" r=".75"><stop offset="0" style="stop-color:var(--fruit-100)"/><stop offset=".55" style="stop-color:var(--fruit)"/><stop offset="1" style="stop-color:var(--fruit-700)"/></radialGradient></defs>
    <path d="M20 2C20 2 4 22 4 33a16 16 0 0 0 32 0C36 22 20 2 20 2Z" fill="url(#${k})"/><ellipse cx="13" cy="32" rx="3" ry="6" transform="rotate(14 13 32)" fill="#fff" opacity=".85"/></svg>`;
}

const make = { strawberry, cherries, wedge, drop };
document.querySelectorAll('[data-fruit]').forEach((el) => { const f = make[el.dataset.fruit]; if (f) el.innerHTML = f(); });
