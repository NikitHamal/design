// NDS linter: enforces the hard bans from ai/DESIGN.md. Usage: node tools/lint.mjs [paths...]
// Default: whole repo except the imported Oro replica (oro/css, oro/js, oro/assets), node_modules and .git.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative, sep } from 'node:path';

const root = process.cwd();
const skip = (p) => /(^|[\\/])(node_modules|\.git|dist)([\\/]|$)/.test(p) || /^oro[\\/](css|js|assets|index\.html|README\.md)/.test(relative(root, p));
const exts = new Set(['.html', '.css', '.js', '.mjs', '.md']);
const rules = [
  ['no-shadow', /(box-shadow|text-shadow)\s*:\s*(?!none\b)[^;}]+|drop-shadow\(/i, 'shadows are banned'],
  ['no-gradient', /(linear|radial|conic)-gradient\(/i, 'gradients are banned', (l, f) => /nds-allow/.test(l) || f.includes(sep + 'juice' + sep) || f.includes(sep + 'juice2' + sep)],
  ['no-emoji', /\p{Extended_Pictographic}/u, 'emoji are banned'],
  ['no-live-badge', />\s*live\s*</i, 'no LIVE badges'],
  ['no-pill-999', /border-radius\s*:\s*[^;]*\b9{3,}px/i, 'radii are finite: use var(--r-pill)'],
  ['no-eyebrow', /text-transform\s*:\s*uppercase/i, 'no uppercase eyebrow labels', (l, f) => f.includes('oro' + sep + 'system')],
  ['no-numbered-sections', />\s*0[1-9]\s*</, 'no numbered sections'],
  ['no-italic-headline', /<h[1-3][^>]*>[^<]*<(em|i)>/i, 'no italic word in a headline'],
  ['no-avatar-ring', /\.avatar[^{]*\{[^}]*\bborder\s*:\s*[^;}]*\bsolid/i, 'no ring around a profile picture'],
];
const hex = /#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/i;

function walk(p, out = []) {
  if (skip(p)) return out;
  const st = statSync(p);
  if (st.isDirectory()) readdirSync(p).forEach((n) => walk(join(p, n), out));
  else if (exts.has(extname(p))) out.push(p);
  return out;
}

const targets = process.argv.slice(2).length ? process.argv.slice(2) : ['.'];
const files = targets.flatMap((t) => walk(join(root, t)));
let errors = 0, warns = 0;
for (const f of files) {
  const rel = relative(root, f);
  const isCss = f.endsWith('.css'), isMd = f.endsWith('.md');
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    for (const [id, re, msg, ignore] of rules) {
      if (isMd && id !== 'no-emoji') continue;
      if (id === 'no-shadow' && /^\s*[-*|]/.test(line) && f.endsWith('.md')) continue;
      if (re.test(line) && !(ignore && ignore(line, f))) { errors++; console.log(`${rel}:${i + 1}  ${id}  ${msg}`); }
    }
    if (isCss && !rel.endsWith('tokens.css') && !rel.startsWith('oro') && hex.test(line)) { warns++; console.log(`${rel}:${i + 1}  hard-coded-colour  use a role token (warning)`); }
  });
}
console.log(`${files.length} files, ${errors} errors, ${warns} warnings`);
process.exit(errors ? 1 : 0);
