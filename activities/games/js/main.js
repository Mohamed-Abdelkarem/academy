// 🎮 Game workshop: one game at a time (?g=move …). Start the MakeCode lesson once, then continue from My Projects.
import { GAMES, STRINGS, LINKS } from './content.js';
import { pick, applyStrings, wireLangButton, getLang } from '../../../assets/js/core/i18n.js';
import { load, save } from '../../../assets/js/core/storage.js';

applyStrings(STRINGS);
wireLangButton(document.getElementById('lang-btn'));
const T = pick(STRINGS);
const KEY = 'games:done';
const done = new Set(load(KEY, []));
const want = new URLSearchParams(location.search).get('g');
const game = GAMES.find((g) => g.id === want) ?? GAMES[0];
const isAr = () => getLang() === 'ar';

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// [[Button]] → on-screen button · {{term}} → English term · **x** → bold · <<ns:Word>> → toolbox section chip
const rich = (s) => esc(s)
  .replace(/\[\[(.+?)\]\]/g, '<span class="ui">$1</span>')
  .replace(/\{\{(.+?)\}\}/g, '<span class="en">$1</span>')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/&lt;&lt;(\w+):(.+?)&gt;&gt;/g, '<span class="sec sec-$1">$2</span>');
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
};
const out = (href, cls, label) => {
  const a = el('a', cls, esc(label));
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
};
const allDone = (g) => {
  const n = (g.ar.challenges ?? []).filter((c) => c.kind !== 'star').length;
  return n > 0 && [...Array(n).keys()].every((i) => done.has(`${g.id}:${i}`));
};

function bar() {
  const nav = document.getElementById('mission-bar');
  nav.innerHTML = '';
  for (const g of GAMES) {
    const a = el('a', 'm-dot' + (g === game ? ' current' : '') + (allDone(g) ? ' done' : ''));
    a.href = `?g=${g.id}`;
    a.innerHTML = `<span class="m-ico">${g.icon}</span><span>${esc(pick(g).name)}</span>`;
    nav.append(a);
  }
}

function render() {
  const S = pick(game);
  const app = document.getElementById('app');
  app.innerHTML = '';
  const head = el('section', 'm-head');
  head.append(el('div', 'm-big', game.icon), el('h1', '', esc(S.title)), el('p', 'muted', rich(S.story)));
  app.append(head);

  // start once, then continue from My Projects (re-opening the lesson link makes a new empty game)
  const start = el('section', 'start');
  const first = el('div', 'card start-box');
  first.append(el('h3', '', esc(S.firstT || T.firstT)), out(LINKS[game.tut], 'btn btn-accent', S.firstGo || T.firstGo));
  const again = el('div', 'card start-box');
  again.append(el('h3', '', esc(T.againT)), out(LINKS.home, 'btn btn-primary', T.againGo), el('p', 'muted small', rich(S.againText || T.againText)));
  start.append(first, again);
  app.append(start);

  // words of this game: English term + fixed Arabic meaning, same look as the toolbox
  app.append(el('h2', 'section-t', esc(T.words)));
  const words = el('div', 'words');
  for (const [term, ar, , en, ns] of game.words) {
    const w = el('div', 'word');
    w.append(el('span', `sec sec-${ns}`, esc(term)), el('span', '', esc(isAr() ? ar : en)));
    words.append(w);
  }
  app.append(words);

  app.append(el('h2', 'section-t', esc(T.challenges)));
  S.challenges.forEach((c, i) => {
    const id = `${game.id}:${i}`;
    const card = el('div', `card ch ${c.kind === 'ch' ? '' : c.kind}`);
    const top = el('div', 'ch-top');
    top.append(el('h3', '', rich(c.t)));
    card.append(top, el('p', '', rich(c.p)));
    const tipHints = c.tips && c.hints?.length === c.tips.length;
    if (c.tips) {
      const ol = el('ol', 'tips');
      c.tips.forEach((t, k) => {
        const li = el('li', '', rich(t));
        if (tipHints) {
          // ideas are independent, so each one has its own 💡 (no clicking through the others)
          const tb = el('button', 'tip-btn', '💡');
          tb.type = 'button';
          tb.title = T.hint;
          tb.setAttribute('aria-label', T.hint);
          tb.setAttribute('aria-expanded', 'false');
          const h = el('div', 'hint', rich(c.hints[k]));
          h.hidden = true;
          tb.addEventListener('click', () => { h.hidden = !h.hidden; tb.setAttribute('aria-expanded', String(!h.hidden)); });
          li.append(' ', tb, h);
        }
        ol.append(li);
      });
      card.append(ol);
    }
    if (c.det) {
      const d = el('div', 'det');
      T.detective.forEach((t) => d.append(el('span', '', esc(t))));
      card.append(d);
    }
    const actions = el('div', 'ch-actions');
    if (c.link) actions.append(out(LINKS[c.link[0]], 'btn btn-danger', c.link[1]));
    const b = el('button', 'btn done-btn' + (done.has(id) ? ' on' : ''), esc(done.has(id) ? T.done : T.notDone));
    b.type = 'button';
    b.addEventListener('click', () => {
      done.has(id) ? done.delete(id) : done.add(id);
      save(KEY, [...done]);
      render();
      bar();
    });
    actions.append(b);
    card.append(actions);
    if (c.hints && !tipHints) {
      // graded hints: each click shows the next one (idea first, never the answer)
      const hb = el('button', 'btn', esc(T.hint));
      hb.type = 'button';
      const box = el('div', 'hint');
      box.hidden = true;
      let shown = 0;
      hb.addEventListener('click', () => {
        // after the last hint the same button hides / shows them again (Mohamed, Dec 11)
        if (shown >= c.hints.length) {
          box.hidden = !box.hidden;
          hb.textContent = box.hidden ? T.hintShow : T.hintHide;
          return;
        }
        box.append(el('p', '', `💡${shown + 1} ` + rich(c.hints[shown])));
        shown += 1;
        box.hidden = false;
        hb.textContent = shown < c.hints.length ? T.hintMore : T.hintHide;
      });
      actions.append(hb);
      card.append(box);
    } else if (c.hint) {
      const hb = el('button', 'btn', esc(T.hint));
      hb.type = 'button';
      const hint = el('div', 'hint', rich(c.hint));
      hint.hidden = true;
      hb.addEventListener('click', () => { hint.hidden = !hint.hidden; });
      actions.append(hb);
      card.append(hint);
    }
    if (c.after) card.append(el('p', 'after', rich(c.after)));
    app.append(card);
  });

  app.append(el('h2', 'section-t', esc(T.homeT)));
  const ol = el('ol', 'steps');
  S.home.forEach((t) => ol.append(el('li', '', `<span>${rich(t)}</span>`)));
  app.append(ol);
}

bar();
render();
