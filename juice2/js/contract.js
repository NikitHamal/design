// Contract: the agent file, shown as it is shipped, and the bans.
import { $, copy } from './core.js';
import { ic } from './icons.js';
const BANS = ['A shadow of any kind', 'An emoji', 'Blue or purple', 'A LIVE badge', 'An uppercase eyebrow', 'A tagline under a heading', 'A generated image', 'A ring around an avatar', 'A file over 1,000 lines'];
export default async function () {
  const ul = $('#bans'); if (!ul) return;
  ul.innerHTML = BANS.map((b) => `<li><span class="x gel">${ic('x', 13, 3)}</span>${b}</li>`).join('');
  let text = ''; try { text = await (await fetch('JUICE2.md')).text(); } catch { text = 'Open JUICE2.md'; }
  $('#ct-pre').textContent = text;
  $('#copy-contract-2').addEventListener('click', () => copy(text, 'Contract copied'));
}
