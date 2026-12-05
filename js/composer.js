// NDS composer. <div class="cmp" data-composer></div> renders the whole prompt composer.
// Options as data attributes: data-variant="full|compact|landing", data-placeholder, data-modes="Build,Plan".
// Events on the element: cmp:send {text, files, mode, model, reasoning}, cmp:stop.
import { placeMenu, toast } from './nds.js';

const MODELS = [
  { id: 'fast', name: 'Fast', sub: 'Quick edits and answers', icon: 'bolt' },
  { id: 'balanced', name: 'Balanced', sub: 'Everyday building', icon: 'auto_awesome' },
  { id: 'deep', name: 'Deep', sub: 'Hard problems, long plans', icon: 'neurology' },
];
const LEVELS = [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }];
const SLASH = [
  { id: 'plan', icon: 'checklist', sub: 'Plan before building' }, { id: 'review', icon: 'rate_review', sub: 'Review the diff' },
  { id: 'fix', icon: 'build', sub: 'Fix the failing check' }, { id: 'explain', icon: 'school', sub: 'Explain this file' },
];
const FILES = ['index.html', 'styles.css', 'app.js', 'pricing.html', 'README.md'];
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function menuFor(trigger, rows, current, onPick) {
  const m = document.createElement('div'); m.className = 'menu listbox'; m.setAttribute('popover', ''); m.setAttribute('role', 'menu');
  m.innerHTML = rows.map((r) => r.sep ? '<div class="sep"></div>' : `<button class="menu-item" role="menuitemradio" aria-checked="${r.id === current}" data-id="${r.id}"><span class="ic">${r.icon || 'circle'}</span><span class="stack"><span>${esc(r.name)}</span>${r.sub ? `<span class="sub">${esc(r.sub)}</span>` : ''}</span><span class="ic s chk">check</span></button>`).join('');
  document.body.append(m);
  m.addEventListener('click', (e) => { const b = e.target.closest('.menu-item'); if (!b) return; m.hidePopover(); onPick(b.dataset.id); });
  m.addEventListener('toggle', (e) => { trigger.setAttribute('aria-expanded', String(e.newState === 'open')); if (e.newState === 'closed') setTimeout(() => m.remove(), 250); });
  m.style.minWidth = '240px'; m.showPopover(); placeMenu(trigger, m);
}

export function composer(el) {
  if (el.dataset.ready) return; el.dataset.ready = '1';
  const variant = el.dataset.variant || 'full';
  const modes = (el.dataset.modes ?? 'Build,Plan').split(',').filter(Boolean);
  const state = { mode: modes[0], model: 'balanced', reasoning: 'medium', files: [], busy: false, queued: '' };
  el.classList.add('cmp'); if (variant !== 'full') el.classList.add(variant);
  const modeIcons = { Build: 'construction', Plan: 'checklist', Ask: 'chat_bubble', Edit: 'edit' };
  el.innerHTML = `
    <div class="cmp-pop" role="listbox"></div>
    <div class="cmp-ctx"></div>
    <div class="cmp-queue" hidden><span class="ic s">schedule_send</span><span class="q"></span><button class="ibtn sm" data-q-clear aria-label="Remove queued message"><span class="ic">close</span></button></div>
    <textarea rows="1" placeholder="${esc(el.dataset.placeholder || 'Describe what to build')}" aria-label="Prompt"></textarea>
    <div class="cmp-bar">
      <button class="ibtn sm" data-cmp-add aria-label="Add" aria-haspopup="menu" aria-expanded="false"><span class="ic">add</span></button>
      ${modes.length > 1 ? `<div class="cmp-mode" data-mode>${modes.map((m, i) => `<button aria-pressed="${i === 0}" data-v="${m}"><span class="ic">${modeIcons[m] || 'circle'}</span><span class="lbl">${m}</span></button>`).join('')}<span class="ind"></span></div>` : ''}
      <button class="cmp-pill" data-model aria-haspopup="menu" aria-expanded="false"><span class="ic">auto_awesome</span><span class="lbl">Balanced</span><span class="ic x">expand_more</span></button>
      <button class="cmp-pill" data-reason aria-haspopup="menu" aria-expanded="false"><span class="ic">neurology</span><span class="lbl">Medium</span><span class="ic x">expand_more</span></button>
      <span class="grow"></span>
      <button class="ibtn sm" data-expand aria-label="Expand"><span class="ic">open_in_full</span></button>
      <button class="ibtn sm" data-mic aria-label="Dictate" aria-pressed="false"><span class="ic tog">mic</span></button>
      <button class="cmp-send" aria-label="Send" disabled><span class="ic up">arrow_upward</span><span class="ic stop fill">stop</span></button>
    </div>
    <input type="file" multiple hidden>`;
  const $ = (s) => el.querySelector(s), ta = $('textarea'), send = $('.cmp-send'), ctx = $('.cmp-ctx'), pop = $('.cmp-pop'), fileIn = $('input[type=file]');

  const sync = () => { const ok = ta.value.trim() || state.files.length; send.classList.toggle('ready', !!ok && !state.busy); send.disabled = !ok && !state.busy; send.setAttribute('aria-label', state.busy ? 'Stop' : 'Send'); };
  const indicator = () => { const w = $('[data-mode]'); if (!w) return; const on = w.querySelector('[aria-pressed="true"]'), ind = w.querySelector('.ind'); ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`; };
  const renderFiles = () => {
    ctx.innerHTML = state.files.map((f, i) => `<span class="cmp-file ${f.url ? 'img' : ''}">${f.url ? `<img src="${f.url}" alt="">` : '<span class="ic">description</span>'}<span class="n">${esc(f.name)}</span><button class="rm" data-rm="${i}" aria-label="Remove ${esc(f.name)}"><span class="ic">close</span></button></span>`).join('');
    sync();
  };
  const addFiles = (list) => { [...list].forEach((f) => state.files.push({ name: f.name || 'pasted-image.png', url: f.type?.startsWith('image/') ? URL.createObjectURL(f) : '' })); renderFiles(); };
  const addMention = (name) => { state.files.push({ name, url: '' }); renderFiles(); };

  const submit = () => {
    const text = ta.value.trim(); if (!text && !state.files.length) return;
    if (state.busy) { state.queued = text; if (text) { $('.cmp-queue .q').textContent = text; $('.cmp-queue').hidden = false; ta.value = ''; sync(); } return; }
    el.dispatchEvent(new CustomEvent('cmp:send', { detail: { text, files: state.files.map((f) => f.name), mode: state.mode, model: state.model, reasoning: state.reasoning } }));
    ta.value = ''; state.files = []; renderFiles(); sync(); ta.focus();
  };
  el.setBusy = (b) => {
    state.busy = !!b; el.classList.toggle('busy', state.busy); sync();
    if (!b && state.queued) { const q = state.queued; state.queued = ''; $('.cmp-queue').hidden = true; ta.value = q; sync(); submit(); }
  };

  /* Slash and mention popup */
  let popItems = [], popIdx = 0;
  const closePop = () => { pop.classList.remove('open'); popItems = []; };
  const drawPop = () => { pop.innerHTML = popItems.map((r, i) => `<button class="menu-item ${i === popIdx ? 'kb' : ''}" data-i="${i}"><span class="ic">${r.icon}</span><span class="n">${esc(r.label)}</span><span class="meta">${esc(r.sub || '')}</span></button>`).join(''); pop.classList.add('open'); };
  const trigger = () => {
    const before = ta.value.slice(0, ta.selectionStart), m = /(^|\s)([/@])([\w.-]*)$/.exec(before);
    if (!m) return closePop();
    const q = m[3].toLowerCase(), from = ta.selectionStart - m[3].length - 1;
    popItems = (m[2] === '/' ? SLASH.map((s) => ({ ...s, label: '/' + s.id, kind: '/' })) : FILES.map((f) => ({ icon: 'description', label: f, sub: '', kind: '@' }))).filter((r) => r.label.toLowerCase().includes(q)).slice(0, 5).map((r) => ({ ...r, from }));
    popIdx = 0; popItems.length ? drawPop() : closePop();
  };
  const choose = (i) => {
    const r = popItems[i]; if (!r) return;
    ta.setRangeText(r.kind === '/' ? r.label + ' ' : '', r.from, ta.selectionStart, 'end');
    if (r.kind === '@') addMention(r.label);
    closePop(); sync(); ta.focus();
  };
  pop.addEventListener('mousedown', (e) => { e.preventDefault(); const b = e.target.closest('.menu-item'); if (b) choose(+b.dataset.i); });

  ta.addEventListener('input', () => { sync(); trigger(); });
  ta.addEventListener('blur', () => setTimeout(closePop, 120));
  ta.addEventListener('keydown', (e) => {
    if (pop.classList.contains('open')) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); popIdx = (popIdx + (e.key === 'ArrowDown' ? 1 : popItems.length - 1)) % popItems.length; drawPop(); return; }
      if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); choose(popIdx); return; }
      if (e.key === 'Escape') { closePop(); return; }
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(hover: hover)').matches) { e.preventDefault(); submit(); }
  });
  ta.addEventListener('paste', (e) => { const f = [...(e.clipboardData?.files || [])]; if (f.length) { e.preventDefault(); addFiles(f); } });
  send.addEventListener('click', () => { if (state.busy && !ta.value.trim()) { el.dispatchEvent(new CustomEvent('cmp:stop')); el.setBusy(false); } else submit(); });

  el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('drop'); });
  el.addEventListener('dragleave', (e) => { if (!el.contains(e.relatedTarget)) el.classList.remove('drop'); });
  el.addEventListener('drop', (e) => { e.preventDefault(); el.classList.remove('drop'); addFiles(e.dataTransfer.files); });
  fileIn.addEventListener('change', () => { addFiles(fileIn.files); fileIn.value = ''; });

  el.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t || !el.contains(t)) return;
    if (t.dataset.rm) { state.files.splice(+t.dataset.rm, 1); renderFiles(); }
    else if (t.dataset.qClear !== undefined) { state.queued = ''; $('.cmp-queue').hidden = true; }
    else if (t.dataset.cmpAdd !== undefined) menuFor(t, [{ id: 'photo', name: 'Photos', icon: 'image' }, { id: 'file', name: 'Files', icon: 'attach_file' }, { id: 'mention', name: 'Mention a file', icon: 'alternate_email' }, { id: 'sep', sep: true }, { id: 'url', name: 'Paste a link', icon: 'link' }], '', (id) => {
      if (id === 'photo') { fileIn.accept = 'image/*'; fileIn.click(); } else if (id === 'file') { fileIn.accept = ''; fileIn.click(); }
      else if (id === 'mention') { ta.focus(); ta.setRangeText('@', ta.selectionStart, ta.selectionEnd, 'end'); trigger(); } else { ta.focus(); toast('Paste a link into the field'); }
    });
    else if (t.dataset.model !== undefined) menuFor(t, MODELS, state.model, (id) => { state.model = id; const m = MODELS.find((x) => x.id === id); t.querySelector('.lbl').textContent = m.name; t.querySelector('.ic').textContent = m.icon; });
    else if (t.dataset.reason !== undefined) menuFor(t, LEVELS.map((l) => ({ ...l, icon: 'neurology' })), state.reasoning, (id) => { state.reasoning = id; t.querySelector('.lbl').textContent = LEVELS.find((x) => x.id === id).name; });
    else if (t.dataset.v) { t.parentElement.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === t))); state.mode = t.dataset.v; indicator(); }
    else if (t.dataset.expand !== undefined) { const big = el.classList.toggle('big'); t.querySelector('.ic').textContent = big ? 'close_fullscreen' : 'open_in_full'; ta.focus(); }
    else if (t.dataset.mic !== undefined) { const on = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', String(on)); t.querySelector('.ic').classList.toggle('fill', on); }
  });
  requestAnimationFrame(indicator); document.fonts?.ready.then(indicator); addEventListener('resize', indicator);
  sync();
}

/* Demo wiring: a scripted agent reply so every composer on a docs page feels alive */
export function demoReply(el, log) {
  el.addEventListener('cmp:send', (e) => {
    if (log) { const b = document.createElement('div'); b.className = 'bubble'; b.textContent = e.detail.text || e.detail.files.join(', '); log.append(b); }
    el.setBusy(true); el._t = setTimeout(() => el.setBusy(false), 2600);
  });
  el.addEventListener('cmp:stop', () => clearTimeout(el._t));
}

document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-composer]').forEach((el) => { composer(el); if (el.hasAttribute('data-demo')) demoReply(el, document.querySelector(el.dataset.demo)); }));
