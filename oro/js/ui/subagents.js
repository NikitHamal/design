// Subagent ticker in the chat, and each agent on its own read-only screen with a sibling pill strip.
import { h, ic, esc, $ } from './kit.js';
const AG = [
  ['English greeting', 'general', 'Choose a tone, draft the greeting', 'Hello! Welcome. How can I help you today?', ['Choosing a tone', 'Drafting the greeting']],
  ['Spanish greeting', 'general', 'Greet the user in Spanish, warm and short', '¡Hola! Bienvenido. ¿En qué puedo ayudarte hoy?', ['Choosing a tone', 'Drafting the greeting']],
  ['French greeting', 'general', 'Greet the user in French, polite and short', 'Bonjour ! Bienvenue. Comment puis-je vous aider ?', ['Choosing a tone', 'Drafting the greeting']],
  ['Write 3 markdown greetings', 'build', 'Create greeting_en.md, greeting_es.md and greeting_fr.md', 'All three files are in place.', ['Listed the project', 'Wrote greeting_en.md', 'Wrote greeting_es.md', 'Wrote greeting_fr.md', 'Checked the three files']],
].map(([n, ty, brief, res, steps], i) => ({ id: 'sa' + i, n, ty, brief, res, steps, seed: 'web' + i }));
const av = (a, size) => window.Av.html(a, 'type', size);
const first = (a) => a.n.split(' ')[0];

export function subagentGroup() {
  const el = h(`<div class="sa"><button class="sa-h"><span class="sa-cl">${AG.map((a) => av(a, 28)).join('')}</span>
    <span class="grow"><b>4 subagents done</b><span>Finished in 9s</span></span>${ic('expand_more')}</button>
    <div class="sa-b"><div>${AG.map((a) => `<button class="sa-r" data-a="${a.id}">${av(a)}<span class="grow"><b>${esc(a.n)}</b><span class="s">Done in ${a.steps.length * 2}s</span></span>${ic('check')}${ic('chevron_right')}</button>`).join('')}</div></div></div>`);
  el.querySelector('.sa-h').onclick = () => el.classList.toggle('open');
  el.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => openAgent(b.dataset.a)));
  return el;
}

function openAgent(id) {
  const scr = h(`<div class="sa-scr"></div>`);
  const draw = (cur) => {
    const a = AG.find((x) => x.id === cur);
    scr.innerHTML = `<div class="sa-top"><button class="iconbtn" data-back>${ic('arrow_back')}</button>${av(a, 34)}<span class="grow"><b>${esc(a.n)}</b><span>${a.ty === 'build' ? 'Build' : 'General'} agent · Done in ${a.steps.length * 2}s</span></span></div>
      <div class="sa-body"><div class="sa-user">${esc(a.brief)}</div><div class="t-label-m muted">Worked for ${a.steps.length * 2}s · ${a.steps.length} steps</div>
      ${a.steps.map((s) => `<div class="sa-st"><i>${ic('check', 's')}</i>${esc(s)}</div>`).join('')}<div class="t-body-m">${esc(a.res)}</div></div>
      <div class="sa-pills">${AG.map((x) => `<button data-s="${x.id}" class="${x.id === cur ? 'on' : ''}">${esc(first(x))}</button>`).join('')}</div>`;
    scr.querySelector('[data-back]').onclick = () => { scr.classList.remove('open'); setTimeout(() => scr.remove(), 450); };
    scr.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => draw(b.dataset.s)));
  };
  draw(id); $('#display').append(scr); requestAnimationFrame(() => scr.classList.add('open'));
}
