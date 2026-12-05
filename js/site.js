// Docs chrome: one header and footer for every page. Pages only set <body data-page="...">.
import './nds.js';

const NAV = [
  ['index.html', 'Overview'], ['foundations.html', 'Foundations'], ['components.html', 'Components'],
  ['templates/index.html', 'Templates'], ['oro/system.html', 'Oro'], ['ai.html', 'Agents'], ['juice/index.html', 'Juice'],
];
const depth = (document.body.dataset.depth || '0') | 0;
const base = '../'.repeat(depth);
const here = document.body.dataset.page;

const palettes = ['oro', 'neb', 'ember', 'moss', 'citrus', 'rose', 'teal'];
const header = document.createElement('header');
header.className = 'topbar docs-bar';
header.innerHTML = `
  <a class="brand" href="${base}index.html" aria-label="NDS home"><span class="glyph s shape" data-shape="cookie"><span class="ic fill">hexagon</span></span><span>NDS</span></a>
  <nav class="topnav docs-nav" aria-label="Sections">${NAV.map(([h, l]) => `<a href="${base}${h}" ${here === h.split('/')[0].replace('.html', '') || here === h ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
  <span class="grow"></span>
  <button class="chip sm" data-menu="docs-palette-menu" aria-haspopup="menu"><span class="ic">palette</span><span data-palette-name></span><span class="ic x">expand_more</span></button>
  <button class="ibtn" data-theme-toggle aria-label="Toggle dark mode"><span class="ic">dark_mode</span></button>
  <a class="ibtn" href="https://github.com/NikitHamal/design" aria-label="GitHub repository"><span class="ic">code</span></a>
  <div class="menu" id="docs-palette-menu" popover>${palettes.map((p) => `<button class="menu-item" data-palette-set="${p}" role="menuitemradio" aria-checked="false"><span class="dot l" data-palette="${p}"></span><span class="grow">${p}</span><span class="ic s chk">check</span></button>`).join('')}</div>`;
document.body.prepend(header);
document.body.dataset.chrome = '1';

const style = document.createElement('style');
style.textContent = `
  .docs-bar { border-bottom: 1px solid var(--outline-variant); padding-inline: var(--gutter); }
  .docs-nav { margin-left: var(--sp-4); }
  @media (max-width: 800px) { .docs-nav { display: none; } .docs-bar .brand span:last-child { display: inline; } }
  .docs-foot { padding: var(--sp-10) var(--gutter); border-top: 1px solid var(--outline-variant); color: var(--on-surface-variant); display: flex; gap: var(--sp-4); flex-wrap: wrap; font: 500 13px/20px var(--font); }
`;
document.head.append(style);

const foot = document.createElement('footer');
foot.className = 'docs-foot';
foot.innerHTML = `<span>Nikit Hamal</span><a href="${base}juice/index.html">Juice</a><a href="https://github.com/NikitHamal/design">Source</a>`;
document.body.append(foot);

const refreshName = () => {
  const n = header.querySelector('[data-palette-name]'); if (n) n.textContent = document.documentElement.dataset.palette;
  header.querySelectorAll('.menu .dot').forEach((d) => { d.dataset.theme = document.documentElement.dataset.theme; });
};
document.addEventListener('nds:theme', refreshName); refreshName();
