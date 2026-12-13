// 第13章 点検と整備のきまり：見てさわる（事実は docs/FACTS.md 第13章）
import { E } from './mech.js?v=2026.12.11-118';

const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; };
const btn = (text, on, cls = '') => { const b = el('button', 'btn ' + cls, text); b.onclick = on; return b; };

// 1年のカレンダー：事業用トラックの定期点検（3か月ごと）の月をえらぶ
export function calToy(host, opt = {}) {
  const st = { marks: new Set(), ok: false, tries: 0 };
  const RIGHT = [3, 6, 9]; // 1月に点検したら、次は4月・7月・10月（0から数える）
  const wrap = el('div', 'toy'), info = el('div', 'toy-info'), grid = el('div', 'cal-grid');
  const check = btn('これで確かめる', () => { st.tries++; st.ok = RIGHT.every(m => st.marks.has(m)) && st.marks.size === RIGHT.length; draw(); }, 'toy-b');
  const actions = el('div', 'toy-btns'); actions.append(check);
  wrap.append(grid, actions, info); host.append(wrap);
  function draw() {
    grid.innerHTML = '';
    for (let m = 0; m < 12; m++) {
      const b = el('button', 'cal-m' + (m === 0 ? ' first' : '') + (st.marks.has(m) ? ' on' : ''));
      b.append(el('b', '', `${m + 1}月`), el('small', '', m === 0 ? '点検した' : st.marks.has(m) ? '定期点検' : ''));
      b.setAttribute('aria-pressed', st.marks.has(m) ? 'true' : 'false');
      if (m === 0 || st.ok) b.disabled = true;
      b.onclick = () => { st.marks.has(m) ? st.marks.delete(m) : st.marks.add(m); draw(); };
      grid.append(b);
    }
    info.innerHTML = '';
    const p = el('p');
    if (st.ok) p.textContent = '正解！ 事業用自動車の定期点検は3か月ごと。1月 → 4月 → 7月 → 10月です。';
    else if (st.tries) p.textContent = st.marks.size === 0 ? 'まだ月がえらばれていません。' : '少しちがいます。事業用自動車の定期点検は、何か月ごとだったかな（3か月ごと）。';
    else p.textContent = '月をタップすると「定期点検」の印がつきます。もう一度タップで消えます。';
    info.append(p);
    actions.style.display = st.ok ? 'none' : '';
    if (opt.onChange) opt.onChange({ ok: st.ok });
  }
  draw();
  return { get state() { return { ok: st.ok }; } };
}

// 点検整備記録簿に書くこと（道路運送車両法 第49条）をえらぶ
export const BOOK_RIGHT = ['点検の年月日', '点検の結果', '整備の概要', '整備を完了した年月日'];
const BOOK_WRONG = ['運転した人の好きな色', 'その日の天気', 'ラジオの局'];
export function bookToy(host, opt = {}) {
  const items = [...BOOK_RIGHT, ...BOOK_WRONG].sort(() => Math.random() - 0.5);
  const st = { sel: new Set(), ok: false, tries: 0 };
  const wrap = el('div', 'toy'), info = el('div', 'toy-info'), list = el('div', 'book-list');
  const sheet = el('div', 'book-sheet');
  const check = btn('記録簿を出す', () => { st.tries++; st.ok = BOOK_RIGHT.every(x => st.sel.has(x)) && [...st.sel].every(x => BOOK_RIGHT.includes(x)); draw(); }, 'toy-b');
  const actions = el('div', 'toy-btns'); actions.append(check);
  wrap.append(sheet, list, actions, info); host.append(wrap);
  function draw() {
    sheet.innerHTML = ''; sheet.append(el('b', '', '点検整備記録簿'));
    const ul = el('ul'); if (!st.sel.size) ul.append(el('li', 'empty', '（まだ何も書いていない）'));
    [...st.sel].forEach(x => ul.append(el('li', '', x))); sheet.append(ul);
    list.innerHTML = '';
    items.forEach(x => {
      const b = el('button', 'btn choice' + (st.sel.has(x) ? ' on' : ''), (st.sel.has(x) ? '✓ ' : '') + x);
      b.setAttribute('aria-pressed', st.sel.has(x) ? 'true' : 'false');
      b.disabled = st.ok; if (st.ok && BOOK_RIGHT.includes(x)) b.classList.add('right');
      b.onclick = () => { st.sel.has(x) ? st.sel.delete(x) : st.sel.add(x); draw(); };
      list.append(b);
    });
    info.innerHTML = '';
    const p = el('p'), extra = [...st.sel].filter(x => !BOOK_RIGHT.includes(x)), lack = BOOK_RIGHT.filter(x => !st.sel.has(x));
    if (st.ok) p.textContent = '正解！ 記録簿には、点検の年月日・点検の結果・整備の概要・整備を完了した年月日などを書きます。記録簿は車に備え置きます。';
    else if (st.tries) p.textContent = extra.length ? `「${extra[0]}」は、記録簿に書くことではありません。` : `まだ足りません。あと${lack.length}つ。`;
    else p.textContent = '点検や整備をしたら、記録簿に書くことをタップしてえらぼう。';
    info.append(p); actions.style.display = st.ok ? 'none' : '';
    if (opt.onChange) opt.onChange({ ok: st.ok });
  }
  draw();
  return { get state() { return { ok: st.ok }; } };
}

// 営業所のトラックの台数と、整備管理者
export function mgrToy(host, opt = {}) {
  const st = { n: 3, saw: new Set() };
  const wrap = el('div', 'toy'), info = el('div', 'toy-info');
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 190', role: 'img', 'aria-label': '営業所のトラックの台数' });
  const actions = el('div', 'toy-btns');
  actions.append(btn('− 1台へらす', () => { st.n = Math.max(1, st.n - 1); draw(); }, 'toy-b'), btn('＋ 1台ふやす', () => { st.n = Math.min(10, st.n + 1); draw(); }, 'toy-b'));
  wrap.append(svg, actions, info); host.append(wrap);
  function truck(x, y) {
    const g = E('g', { transform: `translate(${x} ${y})` }, svg);
    E('rect', { x: 0, y: 0, width: 34, height: 18, rx: 2, class: 'mg-box' }, g); E('rect', { x: 34, y: 4, width: 14, height: 14, rx: 2, class: 'mg-cab' }, g);
    E('circle', { cx: 9, cy: 20, r: 4, class: 'mg-tire' }, g); E('circle', { cx: 40, cy: 20, r: 4, class: 'mg-tire' }, g);
  }
  function draw() {
    st.saw.add(st.n);
    const need = st.n >= 5;
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 190, rx: 14, class: 'toy-bg' }, svg);
    E('text', { x: 180, y: 26, class: 'toy-t' }, svg).textContent = `この営業所の事業用トラック：${st.n}台`;
    for (let i = 0; i < st.n; i++) truck(20 + (i % 5) * 66, 46 + Math.floor(i / 5) * 40);
    const g = E('g', {}, svg);
    E('rect', { x: 30, y: 134, width: 300, height: 40, rx: 10, class: need ? 'mg-need' : 'mg-no' }, g);
    E('text', { x: 180, y: 160, class: 'toy-t n' }, g).textContent = need ? '整備管理者を選ぶ必要あり' : '整備管理者の選任は不要（4台以下）';
    info.innerHTML = '';
    const p = el('p');
    p.textContent = need ? '事業用トラックが5台以上の営業所では、整備管理者を選び、15日以内に地方運輸局長に届け出ます。' : '台数をふやして、どこから整備管理者が必要になるか見てみよう。';
    info.append(p);
    actions.children[0].disabled = st.n <= 1; actions.children[1].disabled = st.n >= 10;
    if (opt.onChange) opt.onChange({ saw4: st.saw.has(4), saw5: st.saw.has(5) });
  }
  draw();
  return { get state() { return { n: st.n }; } };
}
