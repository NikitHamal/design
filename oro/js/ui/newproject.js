// New project: one sheet. Name first, Blank selected; Templates, Clone and Folder unfold below. Clones run in the background.
import { sheet, h, ic, esc, snackbar } from './kit.js';
import { state } from '../data.js';

const SRC = [['Blank', 'description', 'Blank'], ['Templates', 'dashboard', 'Templates'], ['Clone', 'cloud_download', 'Clone a repo'], ['Folder', 'folder', 'Import a folder']];
const TPL = [['Landing page', 'web'], ['Portfolio', 'person'], ['Blog', 'article'], ['Dashboard', 'dashboard'], ['Store', 'storefront'], ['Docs', 'menu_book'], ['Arcade', 'sports_esports'], ['React', 'code'], ['Vue', 'code'], ['Express API', 'api']];
const PH = [['Counting objects', 0, .08], ['Receiving objects', .08, .78], ['Resolving deltas', .78, .9], ['Updating files', .9, 1]];
export const phase = (p) => (PH.find((x) => p < x[2]) || PH[3])[0];

export function newProjectSheet({ onProject, onClone }) {
  let src = 'Blank', tpl = 'Landing page', shallow = true, folder = null;
  const s = sheet(`<div class="np">
    <div class="np-name"><input data-name placeholder="Name" autocomplete="off"><button class="np-go" data-go>${ic('check')}</button></div>
    <div class="np-src">${SRC.map(([l, i, g]) => `<button data-s="${l}" class="${l === src ? 'on' : ''}">${ic(i)}<span>${g}</span></button>`).join('')}</div>
    <div class="np-pan" data-p="Templates"><div><div class="np-tpl">${TPL.map(([l, i]) => `<button data-t="${l}" class="${l === tpl ? 'on' : ''}">${ic(i)}<span>${l}</span></button>`).join('')}</div></div></div>
    <div class="np-pan" data-p="Clone"><div><div class="np-fld"><input data-url placeholder="user/repo or https://github.com/..." autocomplete="off"><button class="iconbtn dim" data-paste>${ic('content_paste')}</button></div>
      <button class="np-chip on" data-shallow>${ic('check', 's')}Shallow</button></div></div>
    <div class="np-pan" data-p="Folder"><div><button class="np-pick" data-pick>${ic('folder')}<span data-fn>Choose folder</span>${ic('chevron_right')}</button></div></div></div>`);
  const q = (x) => s.el.querySelector(x), qa = (x) => [...s.el.querySelectorAll(x)];
  const name = q('[data-name]'), url = q('[data-url]'), go = q('[data-go]');
  const valid = (v) => /^(https?:\/\/|git@)\S+/.test(v.trim()) || /^[\w.-]+\/[\w.-]+$/.test(v.trim());
  const repo = (v) => v.trim().replace(/\/$/, '').replace(/\.git$/, '').split(/[/:]/).pop() || '';
  const draw = () => {
    qa('[data-s]').forEach((b) => b.classList.toggle('on', b.dataset.s === src));
    qa('[data-p]').forEach((p) => p.classList.toggle('open', p.dataset.p === src));
    go.innerHTML = ic(src === 'Clone' ? 'cloud_download' : src === 'Folder' ? 'drive_folder_upload' : 'check');
    go.disabled = (src === 'Clone' && !valid(url.value)) || (src === 'Folder' && !folder);
    name.placeholder = src === 'Clone' && repo(url.value) ? repo(url.value) : 'Name';
  };
  qa('[data-s]').forEach((b) => (b.onclick = () => { src = b.dataset.s; draw(); }));
  qa('[data-t]').forEach((b) => (b.onclick = () => { tpl = b.dataset.t; qa('[data-t]').forEach((x) => x.classList.toggle('on', x === b)); }));
  q('[data-shallow]').onclick = (e) => { shallow = !shallow; e.currentTarget.classList.toggle('on', shallow); };
  q('[data-paste]').onclick = () => { url.value = 'stormy-labs/atlas'; draw(); };
  q('[data-pick]').onclick = () => { folder = 'atlas-web'; q('[data-fn]').textContent = 'Documents/atlas-web'; draw(); };
  url.oninput = draw;
  go.onclick = () => {
    const n = name.value.trim();
    if (src === 'Blank' && !n) { name.focus(); return; }
    if (src === 'Clone') onClone(url.value.trim(), n || repo(url.value));
    else onProject(n || (src === 'Templates' ? tpl : folder || 'Untitled'));
    s.close();
  };
  draw(); setTimeout(() => name.focus(), 300);
}

/** Background clone jobs, shared by the list cards. */
export function startClone(url, name, dur = 20000) {
  state.clones = state.clones || [];
  const j = { id: Date.now(), name, url, t0: performance.now(), dur, pct: 0, state: 'run', size: 180 + (url.length * 37) % 300 };
  state.clones.unshift(j); snackbar('Cloning ' + name); return j;
}
export function tickClones() {
  (state.clones || []).forEach((j) => {
    if (j.state !== 'run') return;
    j.pct = Math.min(1, (performance.now() - j.t0) / j.dur);
    if (j.pct >= 1) { j.state = 'done'; state.projects.unshift({ id: 'c' + j.id, name: j.name, when: 'Now', chats: 0, pinned: false, shape: 4 }); snackbar('Cloned ' + j.name); }
  });
  const done = (state.clones || []).some((j) => j.state === 'done');
  state.clones = (state.clones || []).filter((j) => j.state !== 'done');
  return done;
}
export const jobCard = (j) => `<div class="card np-job" data-j="${j.id}"><div class="np-row"><span class="np-ring"><b data-pc>${Math.round(j.pct * 100)}</b></span>
  <span class="grow"><div class="t-title-m one">${esc(j.name)}</div><div class="t-body-s muted" data-ph>${phase(j.pct)} · ${Math.round(j.size * j.pct)} of ${j.size} MB</div></span>
  <button class="iconbtn dim" data-cancel="${j.id}">${ic('close')}</button></div><div class="np-bar"><i style="width:${j.pct * 100}%"></i></div></div>`;
