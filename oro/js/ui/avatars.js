/* Stormy subagent avatars: sixteen drawn characters, flat vector, no gradients, no shadows, no emoji.
   One character per agent type, one seed per agent: the seed picks the palette, the tile shape,
   the eyes, the mouth and the extras, so two agents of one type are cousins, never twins.
   Tile colours come from --bgl / --bgd (light / dark theme), set per avatar. */
(function (g) {
  function xmur3(s) { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19 } return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return (h ^= h >>> 16) >>> 0 } }
  function mul(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  const rng = seed => mul(xmur3(String(seed))());
  const f1 = n => Math.round(n * 10) / 10;
  const W = '#FFFFFF';

  /* l: light tile, d: dark tile, m: main, s: shade, a: accent, k: ink */
  const PAL = [
    { l: '#FFD9CC', d: '#3A1D14', m: '#FF6B4A', s: '#D94A2B', a: '#FFC857', k: '#2B1810' },
    { l: '#FFEFB8', d: '#33290A', m: '#FFB800', s: '#D98A00', a: '#FF6B4A', k: '#2B2210' },
    { l: '#CFF5E3', d: '#0F2B21', m: '#2EC48A', s: '#179467', a: '#FFD166', k: '#0F2A20' },
    { l: '#D4EAFF', d: '#10243D', m: '#3D8BFD', s: '#2A66C9', a: '#FFC857', k: '#0E1F3A' },
    { l: '#F6D8FA', d: '#2E1233', m: '#D14FE0', s: '#9E32AB', a: '#FFE08A', k: '#2A1030' },
    { l: '#FFD6E6', d: '#38101F', m: '#FF4D8D', s: '#D12D6A', a: '#FFF0B3', k: '#33101F' },
    { l: '#E6F7B5', d: '#222E0B', m: '#8BC832', s: '#5E9318', a: '#FF8A4A', k: '#1D2A0A' },
    { l: '#C9F1F2', d: '#0A2A2D', m: '#12A8B0', s: '#0B7C82', a: '#FF8A65', k: '#08262A' },
    { l: '#FDDFC6', d: '#3A2A1E', m: '#F2A65A', s: '#C97B2E', a: '#EF3FD6', k: '#2A1A0C' },
    { l: '#E4E4E4', d: '#262626', m: '#7C8794', s: '#566069', a: '#FFC857', k: '#161A1E' }
  ];

  /* ---- shared parts ---- */
  function eyes(x1, x2, y, R, o, p) {
    const one = (x, st, side) => {
      const lx = f1(o.lx * R * .35), ly = f1(o.ly * R * .3);
      if (st === 1) return `<circle cx="${x}" cy="${y}" r="${f1(R * .62)}" fill="${p.k}"/><circle cx="${f1(x + R * .22)}" cy="${f1(y - R * .22)}" r="${f1(R * .2)}" fill="${W}"/>`;
      if (st === 2) return `<path d="M${f1(x - R)} ${f1(y + R * .35)}Q${x} ${f1(y - R * 1.1)} ${f1(x + R)} ${f1(y + R * .35)}" fill="none" stroke="${p.k}" stroke-width="${f1(R * .52)}" stroke-linecap="round"/>`;
      if (st === 3 && side) return `<path d="M${f1(x - R * .9)} ${y}H${f1(x + R * .9)}" stroke="${p.k}" stroke-width="${f1(R * .52)}" stroke-linecap="round"/>`;
      return `<circle cx="${x}" cy="${y}" r="${R}" fill="${W}"/><circle cx="${f1(x + lx)}" cy="${f1(y + ly)}" r="${f1(R * .56)}" fill="${p.k}"/><circle cx="${f1(x + lx + R * .2)}" cy="${f1(y + ly - R * .22)}" r="${f1(R * .17)}" fill="${W}"/>`;
    };
    return one(x1, o.es, 0) + one(x2, o.es, 1);
  }
  function mouth(cx, cy, w, o, p) {
    const sw = f1(w * .26);
    if (o.mo === 0) return `<path d="M${f1(cx - w)} ${cy}Q${cx} ${f1(cy + w * .95)} ${f1(cx + w)} ${cy}" fill="none" stroke="${p.k}" stroke-width="${sw}" stroke-linecap="round"/>`;
    if (o.mo === 1) return `<path d="M${f1(cx - w)} ${cy}Q${cx} ${f1(cy + w * 1.5)} ${f1(cx + w)} ${cy}Z" fill="${p.k}"/><path d="M${f1(cx - w * .5)} ${f1(cy + w * .62)}Q${cx} ${f1(cy + w * .3)} ${f1(cx + w * .5)} ${f1(cy + w * .62)}Q${cx} ${f1(cy + w * 1.05)} ${f1(cx - w * .5)} ${f1(cy + w * .62)}Z" fill="${p.a}"/>`;
    if (o.mo === 2) return `<path d="M${f1(cx - w * .6)} ${f1(cy + 1)}H${f1(cx + w * .6)}" stroke="${p.k}" stroke-width="${sw}" stroke-linecap="round"/>`;
    return `<ellipse cx="${cx}" cy="${f1(cy + w * .35)}" rx="${f1(w * .42)}" ry="${f1(w * .55)}" fill="${p.k}"/>`;
  }
  const cheeks = (x1, x2, y, R, p) => `<circle cx="${x1}" cy="${y}" r="${R}" fill="${p.a}" opacity=".6"/><circle cx="${x2}" cy="${y}" r="${R}" fill="${p.a}" opacity=".6"/>`;
  const spark = (x, y, s, c) => `<path d="M${x} ${f1(y - s)}Q${x} ${y} ${f1(x + s)} ${y}Q${x} ${y} ${x} ${f1(y + s)}Q${x} ${y} ${f1(x - s)} ${y}Q${x} ${y} ${x} ${f1(y - s)}Z" fill="${c}"/>`;
  const sparkAt = (o, p, x, y) => o.sp ? spark(x, y, 4.2, p.a) : '';

  /* ---- the sixteen characters, 64 x 64 ---- */
  const F = {
    orobi(p, o) {
      const loop = 'M32 32C26 22 21 18 15 18C6 18 6 46 15 46C21 46 26 42 32 32C38 22 43 18 49 18C58 18 58 46 49 46C43 46 38 42 32 32Z';
      return `<path d="${loop}" fill="none" stroke="${p.m}" stroke-width="9" stroke-linejoin="round"/>` +
        `<path d="${loop}" fill="none" stroke="${p.a}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0.1 6.2" stroke-dashoffset="3"/>` +
        `<circle cx="42" cy="22.5" r="8.2" fill="${p.m}" stroke="${p.s}" stroke-width="1.2"/><path d="M39 27.5Q44 29.5 48 26" fill="none" stroke="${p.s}" stroke-width="1.4" stroke-linecap="round"/>` +
        `<circle cx="38.8" cy="21.2" r="3" fill="${W}"/><circle cx="46" cy="19.6" r="3" fill="${W}"/><circle cx="39.4" cy="21.5" r="1.7" fill="${p.k}"/><circle cx="46.6" cy="19.9" r="1.7" fill="${p.k}"/>` +
        `<path d="M47.5 25.5l4 1.6m-4-1.6l3.4 2.8" stroke="${p.s}" stroke-width="1.3" stroke-linecap="round" fill="none"/>` + sparkAt(o, p, 12, 54);
    },
    robot(p, o) {
      let s = '';
      s += o.sp ? `<path d="M15 20Q15 6 32 6Q49 6 49 20Z" fill="${p.a}"/><rect x="11" y="18" width="42" height="5" rx="2.5" fill="${p.a}"/><rect x="29" y="6" width="6" height="9" fill="${p.s}" opacity=".5"/>`
        : `<path d="M32 9V17" stroke="${p.k}" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="8" r="3.6" fill="${p.a}"/>`;
      s += `<rect x="20" y="49" width="24" height="12" rx="5" fill="${p.s}"/><rect x="8" y="27" width="7" height="12" rx="3.5" fill="${p.s}"/><rect x="49" y="27" width="7" height="12" rx="3.5" fill="${p.s}"/>`;
      s += `<rect x="13" y="17" width="38" height="32" rx="10" fill="${p.m}"/><rect x="18" y="23" width="28" height="19" rx="7" fill="${p.k}"/>`;
      const e = o.es;
      if (e === 0) s += `<circle cx="26" cy="32" r="3.4" fill="${p.a}"/><circle cx="38" cy="32" r="3.4" fill="${p.a}"/>`;
      else if (e === 1) s += `<rect x="22" y="28" width="6" height="8" rx="3" fill="${p.a}"/><rect x="36" y="28" width="6" height="8" rx="3" fill="${p.a}"/>`;
      else if (e === 2) s += `<path d="M22.5 34Q26 28 29.5 34M34.5 34Q38 28 41.5 34" fill="none" stroke="${p.a}" stroke-width="2.6" stroke-linecap="round"/>`;
      else s += `<rect x="22" y="30" width="20" height="4.4" rx="2.2" fill="${p.a}"/>`;
      s += `<path d="M27 45.6h10" stroke="${p.k}" stroke-width="2.2" stroke-linecap="round"/><circle cx="16.5" cy="21" r="1.3" fill="${p.s}"/><circle cx="47.5" cy="21" r="1.3" fill="${p.s}"/>`;
      return s + sparkAt(o, p, 54, 10);
    },
    fox(p, o) {
      let s = `<path d="M12 12L26 22L11 28Z" fill="${p.m}"/><path d="M52 12L38 22L53 28Z" fill="${p.m}"/><path d="M15 17L22 22L14.5 25Z" fill="${p.k}"/><path d="M49 17L42 22L49.5 25Z" fill="${p.k}"/>`;
      s += `<path d="M32 56C14 54 7 40 9 27L12 12L25 21Q32 19 39 21L52 12L55 27C57 40 50 54 32 56Z" fill="${p.m}"/>`;
      s += `<path d="M32 56C22 55 15 49 12 41Q23 39 32 47Q41 39 52 41C49 49 42 55 32 56Z" fill="${W}"/>`;
      s += eyes(22.5, 41.5, 34, 3.6, o, p);
      s += `<path d="M28 45.5Q32 43 36 45.5Q34 49 32 49Q30 49 28 45.5Z" fill="${p.k}"/>`;
      s += o.mo === 1 ? `<path d="M32 49v2.5M32 51.5Q29 54.5 26 52.5M32 51.5Q35 54.5 38 52.5" fill="none" stroke="${p.k}" stroke-width="1.6" stroke-linecap="round"/>` : `<path d="M32 49v2M32 51Q29.5 53.5 27 52M32 51Q34.5 53.5 37 52" fill="none" stroke="${p.k}" stroke-width="1.5" stroke-linecap="round"/>`;
      if (o.ch) s += cheeks(16.5, 47.5, 43, 2.6, p);
      return s + sparkAt(o, p, 55, 9);
    },
    owl(p, o) {
      let s = `<path d="M11 18L24 12L22 25Z" fill="${p.s}"/><path d="M53 18L40 12L42 25Z" fill="${p.s}"/>`;
      s += `<ellipse cx="32" cy="36" rx="21" ry="22" fill="${p.m}"/><ellipse cx="32" cy="48" rx="12.5" ry="9.5" fill="${p.a}" opacity=".6"/>`;
      s += `<path d="M27 44q2 2.2 4 0M33 44q2 2.2 4 0M30 49q2 2.2 4 0" fill="none" stroke="${p.k}" stroke-width="1.4" stroke-linecap="round" opacity=".35"/>`;
      s += `<path d="M10 34Q7 50 20 57Q18 44 17 34Z" fill="${p.s}"/><path d="M54 34Q57 50 44 57Q46 44 47 34Z" fill="${p.s}"/>`;
      [23, 41].forEach(x => {
        s += `<circle cx="${x}" cy="29" r="10" fill="${W}" stroke="${p.s}" stroke-width="2"/>`;
        if (o.es === 2) s += `<path d="M${x - 5} 30Q${x} 24 ${x + 5} 30" fill="none" stroke="${p.k}" stroke-width="2.4" stroke-linecap="round"/>`;
        else { s += `<circle cx="${f1(x + o.lx * 1.4)}" cy="${f1(29 + o.ly)}" r="4.6" fill="${p.k}"/><circle cx="${f1(x + o.lx * 1.4 + 1.5)}" cy="${f1(27.6 + o.ly)}" r="1.4" fill="${W}"/>`; if (o.es === 3) s += `<path d="M${x - 10} 29A10 10 0 0 1 ${x + 10} 29Z" fill="${p.m}"/><path d="M${x - 9} 29H${x + 9}" stroke="${p.k}" stroke-width="1.8"/>`; }
      });
      s += `<path d="M28 35H36L32 43Z" fill="${p.a}"/><ellipse cx="25" cy="58" rx="4" ry="2" fill="${p.a}"/><ellipse cx="39" cy="58" rx="4" ry="2" fill="${p.a}"/>`;
      return s + sparkAt(o, p, 55, 9);
    },
    cyclops(p, o) {
      let s = '';
      if (o.sp) s += `<path d="M20 16L17 6M44 16L47 6" stroke="${p.k}" stroke-width="2.4" stroke-linecap="round"/><circle cx="17" cy="6" r="3" fill="${p.a}"/><circle cx="47" cy="6" r="3" fill="${p.a}"/>`;
      else s += `<path d="M18 17L14 8L25 13Z" fill="${p.s}"/><path d="M46 17L50 8L39 13Z" fill="${p.s}"/>`;
      s += `<path d="M10 44C10 24 19 13 32 13C45 13 54 24 54 44Q54 55 43 55H21Q10 55 10 44Z" fill="${p.m}"/>`;
      s += `<circle cx="32" cy="32" r="14" fill="${W}"/><circle cx="${f1(32 + o.lx * 2)}" cy="${f1(33 + o.ly * 2)}" r="8.4" fill="${p.a}"/><circle cx="${f1(32 + o.lx * 2)}" cy="${f1(33 + o.ly * 2)}" r="4.4" fill="${p.k}"/><circle cx="${f1(35 + o.lx * 2)}" cy="${f1(30 + o.ly * 2)}" r="1.8" fill="${W}"/>`;
      if (o.es === 3) s += `<path d="M18 32A14 14 0 0 1 46 32Z" fill="${p.m}"/><path d="M18 32H46" stroke="${p.k}" stroke-width="2"/>`;
      s += o.mo === 1 ? `<path d="M26 50Q32 55 38 50" fill="none" stroke="${p.k}" stroke-width="2.2" stroke-linecap="round"/>` : `<path d="M28 50.5H36" stroke="${p.k}" stroke-width="2.2" stroke-linecap="round"/>`;
      s += `<ellipse cx="21" cy="57" rx="5" ry="3" fill="${p.s}"/><ellipse cx="43" cy="57" rx="5" ry="3" fill="${p.s}"/>`;
      return s;
    },
    flask(p, o) {
      let s = `<path d="M26 10V26L12 48Q7 57 18 57H46Q57 57 52 48L38 26V10Z" fill="${W}" opacity=".92"/>`;
      s += `<path d="M18.5 38L12.6 48Q9.4 55.5 18 55.5H46Q54.6 55.5 51.4 48L45.5 38Q38.5 42.5 32 38.5Q25 34 18.5 38Z" fill="${p.m}"/>`;
      s += `<rect x="23.5" y="7.5" width="17" height="5" rx="2.5" fill="${p.s}"/>`;
      s += `<circle cx="22" cy="34" r="2" fill="${p.a}"/><circle cx="43" cy="31" r="1.6" fill="${p.a}"/><circle cx="29" cy="19" r="2.2" fill="${p.a}"/><circle cx="36" cy="14" r="1.5" fill="${p.a}"/>`;
      s += eyes(26, 38, 47, 2.8, o, p) + mouth(32, 51, 3.4, { mo: o.mo === 3 ? 0 : o.mo }, p);
      s += `<path d="M29 12V25" stroke="${p.k}" stroke-width="1.4" stroke-linecap="round" opacity=".12"/>`;
      return s + sparkAt(o, p, 54, 14);
    },
    octopus(p, o) {
      let s = '';
      [[16, 38, 11, 54, 17, 58], [24, 42, 22, 56, 27, 58], [40, 42, 42, 56, 37, 58], [48, 38, 53, 54, 47, 58]].forEach(t => { s += `<path d="M${t[0]} ${t[1]}Q${t[2]} ${t[3]} ${t[4]} ${t[5]}" fill="none" stroke="${p.s}" stroke-width="7" stroke-linecap="round"/>`; });
      s += `<path d="M11 36C11 20 20 12 32 12C44 12 53 20 53 36Q53 46 44 46H20Q11 46 11 36Z" fill="${p.m}"/>`;
      s += `<ellipse cx="32" cy="12.5" rx="16" ry="5" fill="${p.a}"/><circle cx="32" cy="7.5" r="3" fill="${p.a}"/>`;
      s += `<circle cx="17" cy="25" r="2.4" fill="${p.a}"/><circle cx="47" cy="22" r="1.8" fill="${W}" opacity=".8"/><circle cx="44" cy="30" r="2.2" fill="${p.s}"/>`;
      s += eyes(24, 40, 32, 4.4, o, p) + mouth(32, 40.5, 3.6, o, p);
      if (o.ch) s += cheeks(16, 48, 39, 2.4, p);
      return s;
    },
    beetle(p, o) {
      let s = '';
      [[18, 30, 8, 26], [17, 38, 6, 38], [18, 46, 8, 52], [46, 30, 56, 26], [47, 38, 58, 38], [46, 46, 56, 52]].forEach(l => { s += `<path d="M${l[0]} ${l[1]}L${l[2]} ${l[3]}" stroke="${p.k}" stroke-width="2.6" stroke-linecap="round"/>`; });
      s += `<path d="M26 14L22 6M38 14L42 6" stroke="${p.k}" stroke-width="2.2" stroke-linecap="round"/><circle cx="22" cy="6" r="2" fill="${p.a}"/><circle cx="42" cy="6" r="2" fill="${p.a}"/>`;
      s += `<ellipse cx="32" cy="37" rx="18" ry="20" fill="${p.m}"/><path d="M32 22V57" stroke="${p.k}" stroke-width="2.2"/>`;
      s += `<path d="M14.5 33A18 20 0 0 1 22 20L22 24Q16 28 15 36Z" fill="${W}" opacity=".35"/>`;
      s += `<circle cx="23.5" cy="35" r="3.6" fill="${p.k}"/><circle cx="40.5" cy="35" r="3.6" fill="${p.k}"/><circle cx="25" cy="47" r="3" fill="${p.k}"/><circle cx="39" cy="47" r="3" fill="${p.k}"/><circle cx="32" cy="27.5" r="0" fill="${p.k}"/>`;
      s += `<path d="M21 21A11 10 0 0 1 43 21Q43 26 32 26Q21 26 21 21Z" fill="${p.k}"/>`;
      s += `<circle cx="27" cy="20" r="2.6" fill="${W}"/><circle cx="37" cy="20" r="2.6" fill="${W}"/><circle cx="${f1(27 + o.lx * .7)}" cy="${f1(20.4 + o.ly * .5)}" r="1.2" fill="${p.k}"/><circle cx="${f1(37 + o.lx * .7)}" cy="${f1(20.4 + o.ly * .5)}" r="1.2" fill="${p.k}"/>`;
      return s + sparkAt(o, p, 54, 12);
    },
    astronaut(p, o) {
      let s = `<rect x="18" y="49" width="28" height="13" rx="6" fill="${p.m}"/><circle cx="32" cy="55" r="3" fill="${p.a}"/>`;
      s += `<path d="M32 10V6" stroke="${p.k}" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="5.5" r="2.6" fill="${p.a}"/>`;
      s += `<circle cx="32" cy="31" r="22" fill="#F4F1EA"/><rect x="48" y="26" width="7" height="11" rx="3.5" fill="${p.s}"/><rect x="9" y="26" width="7" height="11" rx="3.5" fill="${p.s}"/>`;
      s += `<rect x="15" y="20" width="34" height="23" rx="11.5" fill="${p.k}"/>`;
      s += `<path d="M20 28Q22 24 27 23.5" fill="none" stroke="${W}" stroke-width="2.2" stroke-linecap="round" opacity=".55"/><circle cx="43" cy="37" r="3.6" fill="${p.m}" opacity=".85"/>`;
      s += o.es === 2 ? `<path d="M23.5 34Q27 28.5 30.5 34M33.5 34Q37 28.5 40.5 34" fill="none" stroke="${p.a}" stroke-width="2.4" stroke-linecap="round"/>` : `<circle cx="26" cy="32" r="3" fill="${p.a}"/><circle cx="38" cy="32" r="3" fill="${p.a}"/><circle cx="${f1(26.9 + o.lx * .5)}" cy="31" r="1" fill="${W}"/><circle cx="${f1(38.9 + o.lx * .5)}" cy="31" r="1" fill="${W}"/>`;
      s += `<path d="M30 38.5Q32 40.2 34 38.5" fill="none" stroke="${p.a}" stroke-width="1.6" stroke-linecap="round"/>`;
      return s + sparkAt(o, p, 10, 12);
    },
    book(p, o) {
      let s = `<rect x="16" y="52" width="34" height="5" rx="2.5" fill="${W}"/><path d="M38 50H45V62L41.5 58.6L38 62Z" fill="${p.a}"/>`;
      s += `<rect x="13" y="8" width="38" height="46" rx="6" fill="${p.m}"/><rect x="13" y="8" width="9" height="46" rx="4.5" fill="${p.s}"/>`;
      s += `<rect x="27" y="15" width="19" height="9" rx="3" fill="${W}"/><path d="M30 18.6h13M30 21.4h8" stroke="${p.k}" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>`;
      s += eyes(30, 43, 35, 4.2, o, p) + mouth(36.5, 44.5, 3.6, { mo: o.mo === 1 ? 0 : o.mo }, p);
      if (o.ch) s += cheeks(25.5, 47.5, 42, 2.4, p);
      return s + sparkAt(o, p, 55, 10);
    },
    cat(p, o) {
      let s = `<path d="M11 31L12 9L28 20Z" fill="${p.m}"/><path d="M53 31L52 9L36 20Z" fill="${p.m}"/><path d="M15.5 25L16 14.5L23.5 20Z" fill="${p.a}"/><path d="M48.5 25L48 14.5L40.5 20Z" fill="${p.a}"/>`;
      s += `<ellipse cx="32" cy="37" rx="22" ry="19" fill="${p.m}"/><path d="M32 19V26M26 20.5L27.5 26M38 20.5L36.5 26" stroke="${p.s}" stroke-width="2.4" stroke-linecap="round"/>`;
      s += `<ellipse cx="32" cy="46" rx="9" ry="6" fill="${W}" opacity=".92"/>`;
      s += eyes(22, 42, 35, 3.8, o, p);
      s += `<path d="M29.4 42.4H34.6L32 45.4Z" fill="${p.a === '#FFC857' ? '#FF6B8A' : p.a}"/><path d="M32 45.4Q30 49 26.5 47.4M32 45.4Q34 49 37.5 47.4" fill="none" stroke="${p.k}" stroke-width="1.5" stroke-linecap="round"/>`;
      s += `<path d="M7 41L16 43M7 47L16 46M57 41L48 43M57 47L48 46" stroke="${p.k}" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>`;
      return s + sparkAt(o, p, 55, 8);
    },
    ghost(p, o) {
      let s = `<path d="M13 55V30Q13 8 32 8Q51 8 51 30V55L44.5 50L38.2 55L32 50L25.8 55L19.5 50Z" fill="${W}"/>`;
      s += `<path d="M13 55V36H18V51L19.5 50ZM51 55V36H46V51L44.5 50Z" fill="${p.m}" opacity="0"/>`;
      if (o.ch) s += `<path d="M13 38H51V44H13Z" fill="${p.m}"/><path d="M40 44V54L35 50.5V44Z" fill="${p.s}"/>`;
      s += eyes(24, 40, 27, 3.6, { ...o, es: o.es === 3 ? 0 : o.es }, p) + mouth(32, 34, 3.4, { mo: o.mo === 2 ? 3 : o.mo }, p);
      s += `<circle cx="18" cy="33" r="2.8" fill="${p.m}" opacity=".5"/><circle cx="46" cy="33" r="2.8" fill="${p.m}" opacity=".5"/>`;
      s += `<ellipse cx="11" cy="36" rx="4" ry="2.6" fill="${W}" transform="rotate(25 11 36)"/><ellipse cx="53" cy="36" rx="4" ry="2.6" fill="${W}" transform="rotate(-25 53 36)"/>`;
      return s + spark(54, 12, 4.4, p.a) + spark(10, 14, 3, p.m);
    },
    frog(p, o) {
      let s = `<ellipse cx="32" cy="40" rx="24" ry="17" fill="${p.m}"/><circle cx="19" cy="25" r="10" fill="${p.m}"/><circle cx="45" cy="25" r="10" fill="${p.m}"/>`;
      s += `<circle cx="19" cy="25" r="7" fill="${W}"/><circle cx="45" cy="25" r="7" fill="${W}"/>`;
      s += `<circle cx="${f1(19 + o.lx * 1.4)}" cy="${f1(25 + o.ly)}" r="3.8" fill="${p.k}"/><circle cx="${f1(45 + o.lx * 1.4)}" cy="${f1(25 + o.ly)}" r="3.8" fill="${p.k}"/><circle cx="${f1(20.4 + o.lx * 1.4)}" cy="${f1(23.6 + o.ly)}" r="1.2" fill="${W}"/><circle cx="${f1(46.4 + o.lx * 1.4)}" cy="${f1(23.6 + o.ly)}" r="1.2" fill="${W}"/>`;
      if (o.es === 3) s += `<path d="M12 25A7 7 0 0 1 26 25Z" fill="${p.m}"/><path d="M38 25A7 7 0 0 1 52 25Z" fill="${p.m}"/>`;
      s += `<path d="M13 41Q32 58 51 41" fill="none" stroke="${p.k}" stroke-width="2.6" stroke-linecap="round"/><circle cx="29.5" cy="35" r="1.1" fill="${p.s}"/><circle cx="34.5" cy="35" r="1.1" fill="${p.s}"/>`;
      s += `<ellipse cx="32" cy="52" rx="11" ry="5" fill="${p.a}" opacity=".55"/><circle cx="14" cy="45" r="3.2" fill="${p.a}" opacity=".7"/><circle cx="50" cy="45" r="3.2" fill="${p.a}" opacity=".7"/>`;
      s += `<circle cx="22" cy="40" r="2" fill="${p.s}"/><circle cx="43" cy="42" r="2.4" fill="${p.s}"/><circle cx="32" cy="43.6" r="1.5" fill="${p.s}"/>`;
      return s + sparkAt(o, p, 55, 7);
    },
    bunny(p, o) {
      let s = `<ellipse cx="22" cy="16" rx="6.4" ry="14" fill="${p.m}" transform="rotate(-9 22 16)"/><ellipse cx="42" cy="16" rx="6.4" ry="14" fill="${p.m}" transform="rotate(9 42 16)"/>`;
      s += `<ellipse cx="22" cy="17" rx="3" ry="9.5" fill="${p.a}" opacity=".75" transform="rotate(-9 22 17)"/><ellipse cx="42" cy="17" rx="3" ry="9.5" fill="${p.a}" opacity=".75" transform="rotate(9 42 17)"/>`;
      s += `<ellipse cx="32" cy="42" rx="20" ry="17" fill="${p.m}"/><ellipse cx="32" cy="49" rx="9" ry="6.4" fill="${W}"/>`;
      s += eyes(23, 41, 40, 3.4, o, p) + `<path d="M29.6 45.4H34.4L32 48Z" fill="${p.s}"/>`;
      s += `<path d="M32 48V50.5M32 50.5Q29.6 53 27 51.2M32 50.5Q34.4 53 37 51.2" fill="none" stroke="${p.k}" stroke-width="1.4" stroke-linecap="round"/>`;
      if (o.mo === 1) s += `<rect x="30" y="51.6" width="4" height="4" rx="1" fill="${W}" stroke="${p.k}" stroke-width="1"/>`;
      if (o.ch) s += cheeks(15, 49, 47, 2.6, p);
      return s + sparkAt(o, p, 55, 30);
    },
    whale(p, o) {
      let s = `<path d="M24 22Q24 14 19 10M24 22Q24 14 29 10" fill="none" stroke="${p.a}" stroke-width="2.6" stroke-linecap="round"/>`;
      s += `<path d="M50 40Q59 38 58 25Q65 30 63 40Q61 47 52 46Z" fill="${p.s}"/>`;
      s += `<ellipse cx="30" cy="40" rx="25" ry="17" fill="${p.m}"/><ellipse cx="28" cy="49.5" rx="18" ry="6" fill="${W}" opacity=".55"/>`;
      s += `<path d="M30 52Q35 58 41 54Q36 50 30 52Z" fill="${p.s}"/>`;
      s += o.es === 2 ? `<path d="M14 37Q17.5 31.5 21 37" fill="none" stroke="${p.k}" stroke-width="2.4" stroke-linecap="round"/>` : `<circle cx="17.5" cy="36" r="3.2" fill="${W}"/><circle cx="${f1(18 + o.lx * .5)}" cy="${f1(36.4 + o.ly * .4)}" r="1.9" fill="${p.k}"/>`;
      s += `<path d="M8 44Q13 48.5 20 45" fill="none" stroke="${p.k}" stroke-width="2" stroke-linecap="round"/>`;
      if (o.ch) s += `<circle cx="24" cy="44" r="2.6" fill="${p.a}" opacity=".7"/>`;
      return s + sparkAt(o, p, 52, 12);
    },
    rocket(p, o) {
      let s = `<path d="M22 40L10 54L22 50Z" fill="${p.m}"/><path d="M42 40L54 54L42 50Z" fill="${p.m}"/><path d="M27 50Q32 64 37 50Z" fill="${p.a}"/>`;
      s += `<path d="M32 4C45 13 47 33 44 50H20C17 33 19 13 32 4Z" fill="${W}"/><path d="M32 4C39 9 43 16 44 24H20C21 16 25 9 32 4Z" fill="${p.m}"/>`;
      s += `<circle cx="32" cy="34" r="8.4" fill="${p.s}"/><circle cx="32" cy="34" r="6" fill="${p.k}"/>`;
      s += o.es === 2 ? `<path d="M28.4 35.4Q30 32.4 31.4 35.4M32.6 35.4Q34 32.4 35.6 35.4" fill="none" stroke="${p.a}" stroke-width="1.5" stroke-linecap="round"/>` : `<circle cx="29.8" cy="34" r="1.5" fill="${p.a}"/><circle cx="34.2" cy="34" r="1.5" fill="${p.a}"/>`;
      s += `<path d="M20 44H44" stroke="${p.m}" stroke-width="3"/>`;
      return s + sparkAt(o, p, 12, 14) + (o.sp ? '' : spark(53, 16, 3, p.a));
    }
  };
  const FAMILIES = Object.keys(F);
  const TYPE_FAMILY = { general: 'orobi', build: 'robot', explore: 'fox', plan: 'owl', review: 'cyclops', test: 'flask', design: 'octopus', debug: 'beetle', research: 'astronaut', docs: 'book' };
  const NAMES = { orobi: 'Orobi', robot: 'Robot', fox: 'Fox', owl: 'Owl', cyclops: 'Cyclops', flask: 'Flask', octopus: 'Painter', beetle: 'Beetle', astronaut: 'Astronaut', book: 'Book', cat: 'Cat', ghost: 'Ghost', frog: 'Frog', bunny: 'Bunny', whale: 'Whale', rocket: 'Rocket' };
  const TYPES = [['general', 'General'], ['build', 'Build'], ['explore', 'Explore'], ['plan', 'Plan'], ['review', 'Review'], ['test', 'Test'], ['design', 'Design'], ['debug', 'Debug'], ['research', 'Research'], ['docs', 'Docs']];

  function family(a, mode) {
    if (a.fam && F[a.fam]) return a.fam;
    if (mode === 'random') return FAMILIES[rng('fam' + a.seed)() * FAMILIES.length | 0];
    return TYPE_FAMILY[a.ty] || 'orobi';
  }
  function opts(seed) {
    const r = rng('opt' + seed);
    return { es: r() * 4 | 0, lx: (r() - .5) * 2, ly: (r() - .35), mo: r() * 4 | 0, ch: r() > .5, sp: r() > .6 };
  }
  function palette(a) { return PAL[rng('pal' + a.seed)() * PAL.length | 0] }
  function html(a, mode, size) {
    mode = mode || 'type';
    const p = palette(a), sh = ['c', 's', 'q'][rng('shp' + a.seed)() * 3 | 0];
    const sz = size ? `--sz:${size}px;` : '';
    const vars = `${sz}--bgl:${p.l};--bgd:${p.d};--fg:${p.s};--fgd:${p.m}`;
    const mono = mode === 'mono' ? ' mono' : '';
    if (mode === 'letter') return `<span class="av2 ${sh}${mono}" style="${vars}"><b class="lt">${(a.n || '?')[0]}</b></span>`;
    const fam = family(a, mode);
    const body = F[fam](p, opts(a.seed + fam));
    return `<span class="av2 ${sh}${mono}" data-f="${fam}" style="${vars}"><svg viewBox="0 0 64 64" aria-hidden="true">${body}</svg></span>`;
  }
  g.Av = { html, TYPES, FAMILIES, TYPE_FAMILY, NAMES, PAL, rng, family };
})(window);
