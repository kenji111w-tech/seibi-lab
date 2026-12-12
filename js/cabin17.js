// 第17章 運転席とエンジンルームの日常点検：見てさわる（自作の絵。点検のしかたは国土交通省「忘れないで！クルマの点検・整備」。docs/FACTS.md 第17章）
import { E } from './mech.js?v=2026.12.11-103';

const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; };
const btn = (text, on, cls = '') => { const b = el('button', 'btn toy-b ' + cls, text); b.onclick = on; return b; };
const pick = (a) => a[Math.random() * a.length | 0];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ウインド・ウォッシャとワイパー：動かしてみて、どこが悪いかを当てる
export const WASH_CASES = {
  ok: { name: 'よい（液が出て、きれいにふき取れる）', see: '液が窓に当たり、ワイパーできれいにふき取れました。' },
  clog: { name: 'ノズルのつまり（液が出ない）', see: 'スイッチを入れても、液が窓に出ません。タンクには液があります。' },
  worn: { name: 'ワイパー・ブレードのゴムの摩耗（拭き残し）', see: '液は出ますが、ワイパーのあとにすじ（拭き残し）が残ります。' },
  empty: { name: 'ウォッシャ液が少ない（空）', see: 'タンクの液がほとんどありません。' }
};
export function washToy(host, opt = {}) {
  const kind = opt.kind || pick(Object.keys(WASH_CASES));
  const st = { sprayed: false, wiped: 0, dry: false, ok: false, miss: '', looked: false, warned: false, tried: false };
  const wrap = el('div', 'toy'), info = el('div', 'toy-info');
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 200', role: 'img', 'aria-label': 'トラックの前の窓とワイパー、ウォッシャ液のタンク' });
  const ops = el('div', 'toy-btns'), ans = el('div', 'lt-ans');
  wrap.append(svg, ops, info, ans); host.append(wrap);
  const level = kind === 'empty' ? 0.08 : 0.7;
  ops.append(
    btn('タンクの液の量を見る', () => { st.looked = true; draw(); }),
    btn('ウォッシャを出す', () => { if (kind === 'empty') { st.warned = true; st.sprayed = false; } else st.sprayed = kind !== 'clog'; st.tried = true; draw(); }),
    btn('ワイパーを動かす', () => { st.dry = !st.sprayed; st.wiped++; draw(); }));
  function draw() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 200, rx: 14, class: 'toy-bg' }, svg);
    // 前の窓
    E('rect', { x: 20, y: 24, width: 230, height: 120, rx: 10, class: 'lt-glass' }, svg);
    E('text', { x: 135, y: 18, class: 'toy-t s' }, svg).textContent = '前の窓（運転席から見る）';
    if (st.sprayed && !st.wiped) [60, 110, 160, 210].forEach(x => E('circle', { cx: x, cy: 70, r: 7, class: 'cb-drop' }, svg));
    if (st.wiped) {
      E('path', { d: 'M40 140 A100 100 0 0 1 230 140', class: 'cb-arc' }, svg);
      if (st.sprayed && kind === 'worn') [70, 90, 110].forEach(y => E('path', { d: `M${60} ${y} Q135 ${y - 30} 210 ${y}`, class: 'cb-streak' }, svg));
    }
    E('line', { x1: 135, y1: 140, x2: st.wiped % 2 ? 60 : 210, y2: 70, class: 'cb-wiper' }, svg);
    E('circle', { cx: 135, cy: 140, r: 6, class: 'cb-pivot' }, svg);
    // タンク
    E('rect', { x: 275, y: 40, width: 60, height: 104, rx: 8, class: 'cb-tank' }, svg);
    if (st.looked) E('rect', { x: 279, y: 40 + 100 * (1 - level), width: 52, height: 100 * level, rx: 4, class: 'cb-liq' }, svg);
    else E('text', { x: 305, y: 96, class: 'toy-t s' }, svg).textContent = '？';
    E('text', { x: 305, y: 166, class: 'toy-t s' }, svg).textContent = 'ウォッシャ液';
    E('text', { x: 305, y: 182, class: 'toy-t s' }, svg).textContent = 'のタンク';
    info.innerHTML = '';
    const p = el('p');
    p.textContent = st.ok ? `正解！ ${WASH_CASES[kind].name}。${{ ok: '日常点検は「よい」です。', clog: 'ノズルがつまると液が出ず、雨や夜に前が見えなくなるおそれがあります。直してから運行します。', worn: 'ブレードのゴムは消耗品です。拭き残しが出たら交換します。', empty: '液が空のままウォッシャのスイッチを入れると、ポンプがこわれることがあります。液を足します。' }[kind]}`
      : st.miss ? st.miss
      : st.warned ? (st.looked ? 'タンクの液がほとんどありません。空のままウォッシャのスイッチを入れると、ポンプがこわれることがあります。結果をえらぼう。' : 'タンクの液を見ないで、ウォッシャを出そうとしました。空のままスイッチを入れると、ポンプがこわれることがあります。先にタンクの液の量を見よう。')
      : st.dry && kind === 'clog' && st.tried ? WASH_CASES.clog.see + '（ワイパーは、乾いたまま動かさず、液を出してから動かします）'
      : st.dry ? 'ワイパーは、乾いたまま動かさず、ウォッシャの液を出してから動かします（国土交通省の点検のしかた）。'
      : st.wiped && st.sprayed ? WASH_CASES[kind].see
      : st.tried && !st.sprayed && kind === 'clog' ? WASH_CASES.clog.see
      : st.looked ? (kind === 'empty' ? WASH_CASES.empty.see : 'タンクには液があります。次はウォッシャを出して、ワイパーを動かそう。')
      : 'まずタンクの液の量を見て、ウォッシャを出し、ワイパーを動かそう。それから、結果をえらぼう。';
    info.append(p);
    ans.innerHTML = '';
    if (!st.ok && (st.looked || st.tried || st.wiped)) {
      ans.append(el('p', 'small', '点検の結果は？'));
      Object.entries(WASH_CASES).forEach(([k, c]) => ans.append(btn(c.name, () => { if (k === kind) st.ok = true; else st.miss = 'ちがうようです。もう一度、液の量・液が出るか・ふき取れるかを見よう。'; draw(); })));
    }
    if (opt.onChange) opt.onChange({ ok: st.ok });
  }
  draw();
  return { get state() { return { ok: st.ok }; } };
}

// リザーバ・タンクとオイル・ゲージ：少ない所をさがす
export const LEVELS = [
  { id: 'brake', name: 'ブレーキ液', hi: 'MAX', lo: 'MIN', why: 'ブレーキ液が下限より少ないと、ブレーキの効きに大きくひびきます。減っているときは、漏れかパッドの摩耗かを確かめます。' },
  { id: 'cool', name: '冷却水', hi: '上限', lo: '下限', why: '冷却水が少ないと、冷やす力が落ちてオーバーヒートのもとになります。漏れが原因のこともあります。' },
  { id: 'oil', name: 'エンジン・オイル', hi: '上', lo: '下', why: 'オイル・ゲージの下の線より少ないときは補充します。オイルが足りないと潤滑が足りず、エンジンへの負担がふえて寿命が縮まります。' }
];
export function levelToy(host, opt = {}) {
  const low = opt.low || pick(LEVELS).id;
  const lv = Object.fromEntries(LEVELS.map(L => [L.id, L.id === low ? 0.1 : 0.45 + Math.random() * 0.4]));
  const st = { ok: false, miss: 0 };
  const wrap = el('div', 'toy'), info = el('div', 'toy-info');
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 200', role: 'img', 'aria-label': 'ブレーキ液と冷却水のタンク、オイル・ゲージ' });
  wrap.append(svg, info); host.append(wrap);
  function draw() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 200, rx: 14, class: 'toy-bg' }, svg);
    E('text', { x: 180, y: 20, class: 'toy-t s' }, svg).textContent = '液の量は例です';
    LEVELS.forEach((L, i) => {
      const x = 30 + i * 112, g = E('g', { class: 'bl-cell', 'data-id': L.id }, svg), TOP = 40, H = 110, UP = TOP + 20, LO = TOP + 80;
      E('rect', { x: x - 10, y: TOP - 10, width: 94, height: H + 20, class: 'bl-hit' + (st.ok && L.id === low ? ' cb-pick' : '') }, g);
      if (L.id === 'oil') {
        // オイル・ゲージ（棒）
        E('rect', { x: x + 32, y: TOP, width: 10, height: H, rx: 4, class: 'cb-gauge' }, g);
        const y = LO - (LO - UP) * (lv[L.id] < 0.2 ? -0.35 : lv[L.id]);
        E('rect', { x: x + 32, y, width: 10, height: TOP + H - y, rx: 3, class: 'cb-oil' }, g);
      } else {
        E('rect', { x, y: TOP, width: 74, height: H, rx: 8, class: 'cb-tank' }, g);
        const y = lv[L.id] < 0.2 ? LO + 16 : LO - (LO - UP) * lv[L.id];
        E('rect', { x: x + 4, y, width: 66, height: TOP + H - y - 4, rx: 4, class: 'cb-liq' + (L.id === 'brake' ? ' brake' : '') }, g);
      }
      E('line', { x1: x - 4, y1: UP, x2: x + 78, y2: UP, class: 'bl-line' }, svg);
      E('line', { x1: x - 4, y1: LO, x2: x + 78, y2: LO, class: 'bl-line' }, svg);
      E('text', { x: x + 78, y: UP - 4, class: 'toy-t s cb-lvl', style: 'text-anchor:end' }, svg).textContent = L.hi;
      E('text', { x: x + 78, y: LO - 4, class: 'toy-t s cb-lvl', style: 'text-anchor:end' }, svg).textContent = L.lo;
      E('text', { x: x + 37, y: TOP + H + 26, class: 'toy-t s' }, svg).textContent = L.name;
    });
    info.innerHTML = '';
    const p = el('p'), L = LEVELS.find(x => x.id === low);
    p.textContent = st.ok ? `正解！ ${L.name}が、下の線（${L.lo}）より少なくなっています。${L.why}` : st.miss ? 'そこは、上と下の線のあいだにあります。ほかを見よう。' : '3つのうち、下の線より少ないものをタップしよう。';
    info.append(p);
    if (opt.onChange) opt.onChange({ ok: st.ok });
  }
  svg.addEventListener('click', e => { if (st.ok) return; const g = e.target.closest && e.target.closest('.bl-cell'); if (!g) return; if (g.dataset.id === low) st.ok = true; else st.miss++; draw(); });
  draw();
  return { get state() { return { ok: st.ok }; } };
}
export { shuffle };
