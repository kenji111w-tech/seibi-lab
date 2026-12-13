// 第14章 道具と測る器具：見てさわる（道具の絵は自作。使いみちは国土交通省の手引から。docs/FACTS.md 第14章）
import { E } from './mech.js?v=2026.12.11-116';

const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; };

// 道具の絵（64×64 の中に描く）
const ICON = {
  hammer: (g) => { E('rect', { x: 29, y: 20, width: 6, height: 38, rx: 2, class: 'tl-wood' }, g); E('rect', { x: 14, y: 8, width: 36, height: 14, rx: 3, class: 'tl-steel' }, g); },
  tgauge: (g) => { E('rect', { x: 27, y: 34, width: 10, height: 26, rx: 3, class: 'tl-dark' }, g); E('circle', { cx: 32, cy: 22, r: 16, class: 'tl-face' }, g); E('line', { x1: 32, y1: 22, x2: 42, y2: 14, class: 'tl-needle' }, g); },
  spanner: (g) => { E('path', { d: 'M18 50 L44 24', class: 'tl-bar' }, g); E('path', { d: 'M40 8 a12 12 0 1 0 16 16 l-6 -2 -2 -6 -6 -2 z', class: 'tl-steel' }, g); E('path', { d: 'M8 46 a10 10 0 1 0 14 14 l-2 -6 -6 -2 -2 -6 z', class: 'tl-steel' }, g); },
  torque: (g) => { E('rect', { x: 6, y: 28, width: 52, height: 8, rx: 4, class: 'tl-dark' }, g); E('circle', { cx: 12, cy: 32, r: 8, class: 'tl-steel' }, g); E('rect', { x: 30, y: 22, width: 16, height: 20, rx: 3, class: 'tl-face' }, g); E('line', { x1: 34, y1: 32, x2: 42, y2: 32, class: 'tl-needle' }, g); },
  scale: (g) => { E('rect', { x: 6, y: 24, width: 52, height: 16, rx: 2, class: 'tl-face' }, g); for (let i = 0; i < 9; i++) E('line', { x1: 10 + i * 5.5, y1: 24, x2: 10 + i * 5.5, y2: i % 2 ? 30 : 34, class: 'tl-tick' }, g); },
  feeler: (g) => { [-30, -15, 0, 15].forEach(a => E('rect', { x: 30, y: 8, width: 5, height: 44, rx: 2, class: 'tl-blade', transform: `rotate(${a} 32 52)` }, g)); E('circle', { cx: 32, cy: 52, r: 6, class: 'tl-dark' }, g); },
  depth: (g) => { E('rect', { x: 8, y: 14, width: 48, height: 10, rx: 2, class: 'tl-steel' }, g); E('rect', { x: 29, y: 24, width: 6, height: 30, class: 'tl-steel' }, g); E('rect', { x: 20, y: 30, width: 24, height: 14, rx: 2, class: 'tl-face' }, g); },
  pgauge: (g) => { E('circle', { cx: 32, cy: 30, r: 22, class: 'tl-face' }, g); E('path', { d: 'M16 38 A18 18 0 1 1 48 38', class: 'tl-arc' }, g); E('line', { x1: 32, y1: 30, x2: 20, y2: 22, class: 'tl-needle' }, g); E('rect', { x: 28, y: 52, width: 8, height: 8, class: 'tl-dark' }, g); },
  scan: (g) => { E('rect', { x: 12, y: 6, width: 34, height: 46, rx: 5, class: 'tl-dark' }, g); E('rect', { x: 17, y: 12, width: 24, height: 18, rx: 2, class: 'tl-screen' }, g); E('path', { d: 'M29 52 Q29 60 46 60 L56 60', class: 'tl-cable' }, g); E('rect', { x: 52, y: 55, width: 8, height: 10, rx: 1, class: 'tl-steel' }, g); },
};
export const TOOLS = {
  hammer: '点検ハンマ', tgauge: 'タイヤ・ゲージ', spanner: 'スパナ', torque: 'トルク・レンチ',
  scale: 'スケール', feeler: 'シックネス・ゲージ', depth: 'ディプス・ゲージ', pgauge: '圧力計', scan: 'スキャンツール',
};
// しごと → 使う道具（国土交通省の手引より）
export const TASKS = [
  ['日常点検で、ホイール・ナットの緩みがないかを確かめる', 'hammer'],
  ['長い距離を走る前に、タイヤの空気圧を測る', 'tgauge'],
  ['ギヤ・ボックスの取付けに緩みがないかを確かめる', 'spanner'],
  ['リーフ・スプリングのUボルトの緩みを確かめる', 'spanner'],
  ['ホイール・ナットを規定トルクで締め付ける', 'torque'],
  ['ブレーキ・チャンバのロッドのストロークを測る', 'scale'],
  ['ブレーキ・ペダルの遊びの量を測る', 'scale'],
  ['ブレーキ・ドラムとライニングのすき間を測る', 'feeler'],
  ['タイヤの溝の深さを測る', 'depth'],
  ['空気圧の保持状態から、エア漏れがないかを見る', 'pgauge'],
  ['車載式故障診断装置の診断の結果を読み取る', 'scan'],
];
export function toolSvg(id, size = 56) {
  const svg = E('svg', { viewBox: '0 0 64 64', width: size, height: size, 'aria-hidden': 'true', class: 'tl-ic' });
  ICON[id](E('g', {}, svg)); return svg;
}

// しごとカードに合う道具をタップする
export function toolToy(host, opt = {}) {
  const order = TASKS.map((_, i) => i).sort(() => Math.random() - 0.5);
  const st = { k: 0, right: 0, miss: '', ok: false, picked: '' };
  const wrap = el('div', 'toy'), card = el('div', 'tl-card'), box = el('div', 'tl-box'), info = el('div', 'toy-info');
  const next = el('button', 'btn primary tl-next', 'つぎのしごと'); next.onclick = () => { st.k = (st.k + 1) % order.length; st.ok = false; st.miss = ''; st.picked = ''; draw(); };
  wrap.append(card, box, info, next); host.append(wrap);
  function draw() {
    const [task, ans] = TASKS[order[st.k]];
    card.innerHTML = ''; card.append(el('small', '', `しごと ${st.right + 1}`), el('b', '', task));
    box.innerHTML = '';
    Object.keys(TOOLS).forEach(id => {
      const b = el('button', 'tl-pick' + (st.ok && id === ans ? ' right' : '') + (st.picked === id && id !== ans ? ' wrong' : ''));
      b.append(toolSvg(id), el('span', '', TOOLS[id]));
      b.disabled = st.ok;
      b.onclick = () => { st.picked = id; if (id === ans) { st.ok = true; st.right++; st.miss = ''; } else st.miss = `「${TOOLS[id]}」ではありません。`; draw(); };
      box.append(b);
    });
    info.innerHTML = '';
    const p = el('p');
    p.textContent = st.ok ? `正解！ ${TOOLS[ans]}を使います（国土交通省の手引）。` : st.miss ? st.miss + 'もう一度えらぼう。' : 'このしごとに使う道具をタップしよう。';
    info.append(p, el('p', 'small', `正解した数：${st.right}`));
    next.hidden = !st.ok;
    if (opt.onChange) opt.onChange({ right: st.right });
  }
  draw();
  return { get state() { return { right: st.right }; } };
}

// シックネス・ゲージで、すき間を測る（数値は仕組みを見るための例）
export function gapToy(host, opt = {}) {
  const BLADES = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
  const st = { gap: BLADES[1 + (Math.random() * 5 | 0)], tried: new Set(), cur: null, answer: null, ok: false };
  const wrap = el('div', 'toy'), info = el('div', 'toy-info');
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 200', role: 'img', 'aria-label': 'すき間にシックネス・ゲージの板を入れる絵' });
  const blades = el('div', 'gap-blades'), ansRow = el('div', 'toy-btns');
  wrap.append(svg, blades, info, ansRow); host.append(wrap);
  const fits = (b) => b <= st.gap + 1e-9;
  function draw() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 200, rx: 14, class: 'toy-bg' }, svg);
    const px = 60, gy = 100, gh = st.gap * px; // 1mm を 60px に拡大
    E('rect', { x: 150, y: 30, width: 170, height: gy - gh / 2 - 30, class: 'gap-drum' }, svg);
    E('rect', { x: 150, y: gy + gh / 2, width: 170, height: 170 - gy - gh / 2, class: 'gap-lining' }, svg);
    E('text', { x: 235, y: 50, class: 'toy-t w' }, svg).textContent = 'ドラム';
    E('text', { x: 235, y: 158, class: 'toy-t w' }, svg).textContent = 'ライニング';
    E('text', { x: 180, y: 192, class: 'toy-t s' }, svg).textContent = 'すき間を大きくして描いた絵（数値は例）';
    if (st.cur != null) {
      const t = st.cur * px, f = fits(st.cur);
      E('rect', { x: f ? 70 : 40, y: gy - t / 2, width: f ? 150 : 108, height: t, rx: 1, class: 'gap-blade' + (f ? '' : ' ng') }, svg);
      E('text', { x: 14, y: 22, class: 'toy-t', style: 'text-anchor:start' }, svg).textContent = `${st.cur.toFixed(1)}mm の板` + (f ? '：入る' : '：入らない');
    } else E('text', { x: 20, y: gy + 5, class: 'toy-t s', style: 'text-anchor:start' }, svg).textContent = '← 板を入れてみよう';
    blades.innerHTML = '';
    BLADES.forEach(b => { const x = el('button', 'btn toy-b gap-b' + (st.tried.has(b) ? (fits(b) ? ' in' : ' out') : '') + (st.cur === b ? ' on' : ''), b.toFixed(1)); x.onclick = () => { st.cur = b; st.tried.add(b); draw(); }; x.disabled = st.ok; blades.append(x); });
    ansRow.innerHTML = '';
    const lastIn = BLADES.filter(b => st.tried.has(b) && fits(b)).pop(), firstOut = BLADES.find(b => st.tried.has(b) && !fits(b));
    const known = lastIn != null && firstOut != null && Math.abs(firstOut - lastIn - 0.1) < 1e-9;
    info.innerHTML = '';
    const p = el('p');
    if (st.ok) p.textContent = `正解！ すき間はおよそ ${st.gap.toFixed(1)}mm。入る板のうち一番厚いものが、すき間の大きさの目安です。規定の値は、その車の整備要領書で確かめます。`;
    else if (known) {
      p.textContent = `${lastIn.toFixed(1)}mm は入り、${firstOut.toFixed(1)}mm は入りません。すき間はどれくらい？`;
      [lastIn, firstOut].forEach(v => { const b = el('button', 'btn toy-b', `およそ ${v.toFixed(1)}mm`); b.onclick = () => { if (v === lastIn) st.ok = true; else st.wrongAns = true; draw(); }; ansRow.append(b); });
      if (st.wrongAns) info.append(el('p', 'small', '入らなかった板の厚さより、すき間はせまいはず。'));
    } else p.textContent = '板の厚さ（mm）をえらんで、すき間に入れてみよう。入る板と入らない板のさかいめを見つけよう。';
    info.prepend(p);
    if (opt.onChange) opt.onChange({ ok: st.ok });
  }
  draw();
  return { get state() { return { ok: st.ok }; } };
}
