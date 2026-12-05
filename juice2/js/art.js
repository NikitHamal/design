// Drawn fruit and print. Nothing here is an image file: a cut citrus in SVG with a lit peel and juice sacs,
// and a two-colour halftone. Colours come from the flavor tokens, so everything follows data-flavor.

function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const P = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
const f = (n) => n.toFixed(2);

/* A cut citrus. opts: id (unique), n segments, sacs per segment, rough (peel bump), detail */
export function citrus({ id = 'c', n = 10, sacs = 70, detail = true, seed = 3 } = {}) {
  const rand = rng(seed), R = 96, pith = 90, r1 = 84, r0 = 8, step = (Math.PI * 2) / n, gap = 0.035;
  let segs = '', sacsSvg = '';
  for (let i = 0; i < n; i++) {
    const a = i * step - Math.PI / 2, w = step / 2 - gap, wi = w * 0.22;
    const [ox0, oy0] = P(r1, a - w), [ox1, oy1] = P(r1, a + w), [ix0, iy0] = P(r0, a - wi), [ix1, iy1] = P(r0, a + wi);
    segs += `<path d="M${f(ix0)} ${f(iy0)} L${f(ox0)} ${f(oy0)} A${r1} ${r1} 0 0 1 ${f(ox1)} ${f(oy1)} L${f(ix1)} ${f(iy1)} Z" fill="url(#${id}-seg)" stroke="var(--f-50)" stroke-width="4" stroke-linejoin="round"/>`;
    if (!detail) continue;
    for (let k = 0; k < sacs; k++) {
      const rr = r0 + 8 + rand() * (r1 - r0 - 14), spread = (w * (0.28 + (rr / r1) * 0.72)) * 0.86, aa = a + (rand() * 2 - 1) * spread;
      const [x, y] = P(rr, aa), len = 2.6 + rand() * 4.4, wid = 0.9 + rand() * 1.1, deg = (aa * 180) / Math.PI;
      const hi = rand() > 0.5;
      sacsSvg += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(wid)}" ry="${f(len)}" transform="rotate(${f(deg + 90)} ${f(x)} ${f(y)})" fill="${hi ? 'var(--f-50)' : 'var(--f-700)'}" opacity="${hi ? f(0.2 + rand() * 0.35) : f(0.1 + rand() * 0.16)}"/>`;
    }
  }
  return `<svg class="citrus" viewBox="-100 -100 200 200" role="img" aria-label="Cut citrus">
<defs>
  <radialGradient id="${id}-seg" cx="50%" cy="50%" r="55%"><stop offset="0" style="stop-color:var(--f-100)"/><stop offset=".45" style="stop-color:var(--f-300)"/><stop offset="1" style="stop-color:var(--f-500)"/></radialGradient>
  <radialGradient id="${id}-rind" cx="38%" cy="30%" r="80%"><stop offset="0" style="stop-color:var(--f-400)"/><stop offset=".6" style="stop-color:var(--f-600)"/><stop offset="1" style="stop-color:var(--f-800)"/></radialGradient>
  <radialGradient id="${id}-gl" cx="30%" cy="22%" r="62%"><stop offset="0" stop-color="white" stop-opacity=".5"/><stop offset=".5" stop-color="white" stop-opacity=".08"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
  <filter id="${id}-wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="3.2"/></filter>
  <filter id="${id}-bump" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed + 4}" result="t"/><feDiffuseLighting in="t" surfaceScale="2.6" diffuseConstant="1.1" lighting-color="white" result="l"><feDistantLight azimuth="225" elevation="50"/></feDiffuseLighting><feComposite in="l" in2="SourceGraphic" operator="in"/></filter>
  <clipPath id="${id}-clip"><circle r="${R}"/></clipPath>
</defs>
<g class="spin">
  <circle r="${R}" fill="url(#${id}-rind)"/>
  <circle r="${R}" fill="white" filter="url(#${id}-bump)" style="mix-blend-mode:soft-light" opacity=".95"/>
  <circle r="${pith}" style="fill:var(--f-50)" filter="url(#${id}-wob)"/>
  <circle r="${pith - 3}" fill="none" style="stroke:var(--f-100)" stroke-width="4" opacity=".7"/>
  <g filter="url(#${id}-wob)">${segs}</g>
  <g>${sacsSvg}</g>
  <circle r="${r0 + 2}" style="fill:var(--f-50)" opacity=".9"/>
</g>
<circle r="${R}" fill="url(#${id}-gl)" clip-path="url(#${id}-clip)"/>
<path d="M-70 -52 A 86 86 0 0 1 -30 -82" fill="none" stroke="white" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>
<path d="M-77 -38 A 86 86 0 0 1 -72 -46" fill="none" stroke="white" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
</svg>`;
}

/* Two-colour riso halftone. Two rotated dot grids overprint with multiply, slightly misregistered. */
export function halftone(el) {
  const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
  const mode = el.dataset.print || 'diag', gap = +el.dataset.gap || 11;
  const field = {
    diag: (x, y) => 1 - (x / w * 0.55 + y / h * 0.45),
    rad: (x, y) => 1 - Math.hypot(x / w - 0.72, y / h - 0.3) * 1.5,
    low: (x, y) => y / h * 1.05 - 0.05,
  }[mode];
  const layer = (angle, color, off, scale) => {
    let out = ''; const d = Math.hypot(w, h), c = d / 2;
    for (let gy = -c; gy < c; gy += gap) for (let gx = -c; gx < c; gx += gap) {
      const [rx, ry] = [gx * Math.cos(angle) - gy * Math.sin(angle) + w / 2 + off, gx * Math.sin(angle) + gy * Math.cos(angle) + h / 2 + off];
      if (rx < -gap || ry < -gap || rx > w + gap || ry > h + gap) continue;
      const v = Math.max(0, Math.min(1, field(rx, ry))) * scale; if (v < 0.04) continue;
      out += `<circle cx="${f(rx)}" cy="${f(ry)}" r="${f(Math.sqrt(v) * gap * 0.62)}"/>`;
    }
    return `<g style="fill:${color}">${out}</g>`;
  };
  el.querySelector('svg.ht')?.remove();
  el.insertAdjacentHTML('afterbegin', `<svg class="ht" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${layer(0.26, 'var(--f-300)', 3, 1.05)}${layer(0.79, 'var(--f-600)', 0, 0.95)}</svg>`);
}

export function mountArt() {
  document.querySelectorAll('[data-citrus]').forEach((el, i) => {
    const o = el.dataset.citrus ? JSON.parse(el.dataset.citrus) : {};
    el.innerHTML = citrus({ id: 'c' + i, seed: 3 + i, ...o });
  });
  const run = () => document.querySelectorAll('[data-print]').forEach(halftone);
  run(); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(run, 160); });
}
