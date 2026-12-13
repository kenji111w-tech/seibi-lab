// 第16章 灯火とバッテリの日常点検：見てさわる（自作の絵。色は保安基準の細目告示、点検のしかたは国土交通省の手引。docs/FACTS.md 第16章）
import { E } from './mech.js?v=2026.12.11-107';

const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; };
const btn = (text, on, cls = '') => { const b = el('button', 'btn toy-b ' + cls, text); b.onclick = on; return b; };

// 灯火：名前・色（告示）・どの操作で点くか
export const LIGHTS = [
  { id: 'head', name: '前照灯', color: '白', fill: '#fffbe0', by: 'head', side: 'front' },
  { id: 'turnFL', name: '方向指示器（前・左）', color: '橙', fill: '#ffa21e', by: 'left', side: 'front' },
  { id: 'turnFR', name: '方向指示器（前・右）', color: '橙', fill: '#ffa21e', by: 'right', side: 'front' },
  { id: 'stop', name: '制動灯', color: '赤', fill: '#ff3b30', by: 'brake', side: 'rear' },
  { id: 'turnRL', name: '方向指示器（後ろ・左）', color: '橙', fill: '#ffa21e', by: 'left', side: 'rear' },
  { id: 'turnRR', name: '方向指示器（後ろ・右）', color: '橙', fill: '#ffa21e', by: 'right', side: 'rear' },
  { id: 'back', name: '後退灯', color: '白', fill: '#ffffff', by: 'back', side: 'rear' },
];

// スイッチやペダルで灯火を点けて、点かない灯（球切れ）をさがす
export function lightToy(host, opt = {}) {
  const broken = LIGHTS[Math.floor(Math.random() * LIGHTS.length)].id;
  const st = { on: new Set(), blink: true, tried: new Set(), ok: false, miss: '' };
  const wrap = el('div', 'toy'), info = el('div', 'toy-info');
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 200', role: 'img', 'aria-label': 'トラックの前と後ろの灯火' });
  const ops = el('div', 'toy-btns lt-ops'), ans = el('div', 'lt-ans');
  wrap.append(svg, ops, info, ans); host.append(wrap);
  const OPS = [['head', '前照灯を点ける'], ['left', '左ウインカー'], ['right', '右ウインカー'], ['brake', 'ブレーキをふむ'], ['back', 'ギアを後退（R）']];
  OPS.forEach(([k, t]) => ops.append(btn(t, () => { st.on.has(k) ? st.on.delete(k) : st.on.add(k); if (k === 'left') st.on.delete('right'); if (k === 'right') st.on.delete('left'); st.tried.add(k); draw(); })));
  let timer = setInterval(() => { if (!svg.isConnected) { clearInterval(timer); return; } st.blink = !st.blink; drawSvg(); }, 500);
  function lamp(L, x, y, w, h) {
    const lit = st.on.has(L.by) && L.id !== broken && (!L.by.match(/left|right/) || st.blink);
    E('rect', { x, y, width: w, height: h, rx: 4, class: 'lt-lens', style: lit ? `fill:${L.fill}` : '' }, svg);
    if (lit) E('rect', { x: x - 3, y: y - 3, width: w + 6, height: h + 6, rx: 6, class: 'lt-glow', style: `stroke:${L.fill}` }, svg);
  }
  function draw() { drawSvg(); drawUi(); }
  function drawSvg() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 200, rx: 14, class: 'toy-bg' }, svg);
    // 前（左の絵）
    E('text', { x: 88, y: 22, class: 'toy-t s' }, svg).textContent = '前から見る';
    E('rect', { x: 20, y: 34, width: 136, height: 120, rx: 10, class: 'lt-cab' }, svg);
    E('rect', { x: 34, y: 46, width: 108, height: 40, rx: 4, class: 'lt-glass' }, svg);
    // 前から見ると、車の左は見る人の右側
    lamp(LIGHTS[2], 26, 116, 18, 14); lamp(LIGHTS[0], 48, 112, 26, 20); lamp(LIGHTS[0], 102, 112, 26, 20); lamp(LIGHTS[1], 132, 116, 18, 14);
    // 後ろ（右の絵）
    E('text', { x: 272, y: 22, class: 'toy-t s' }, svg).textContent = '後ろから見る';
    E('rect', { x: 196, y: 34, width: 152, height: 100, rx: 4, class: 'lt-body' }, svg);
    E('rect', { x: 196, y: 138, width: 152, height: 16, rx: 3, class: 'lt-bumper' }, svg);
    lamp(LIGHTS[4], 200, 140, 18, 12); lamp(LIGHTS[3], 222, 140, 18, 12); lamp(LIGHTS[6], 244, 140, 16, 12);
    lamp(LIGHTS[6], 284, 140, 16, 12); lamp(LIGHTS[3], 304, 140, 18, 12); lamp(LIGHTS[5], 326, 140, 18, 12);
    E('text', { x: 180, y: 186, class: 'toy-t s' }, svg).textContent = '左右は、運転席から見た向き（前から見ると逆になる）';
  }
  function drawUi() {
    ops.querySelectorAll('button').forEach((b, i) => { const k = OPS[i][0]; b.classList.toggle('on', st.on.has(k)); b.setAttribute('aria-pressed', st.on.has(k) ? 'true' : 'false'); b.disabled = st.ok; });
    info.innerHTML = '';
    const p = el('p');
    if (st.ok) p.textContent = `正解！「${LIGHTS.find(L => L.id === broken).name}」が点きませんでした。日常点検では、エンジン・スイッチを入れて、灯火の点灯具合や方向指示器の点滅具合を見ます。点かないときは、直してから運行します。`;
    else p.textContent = st.miss || (st.tried.size < 3 ? '日常点検です。ボタンで灯火を点けて、1つだけ点かない灯をさがそう（後ろの灯は、ひとりでは見えにくいので、だれかに見てもらうなどして確かめます）。' : '点かない灯は、どれかな。下から答えよう。');
    info.append(p);
    ans.innerHTML = '';
    if (!st.ok && st.tried.size >= 1) {
      ans.append(el('p', 'small', '点かなかった灯は？'));
      LIGHTS.forEach(L => { const b = el('button', 'btn choice', L.name); b.onclick = () => { if (L.id === broken) { st.ok = true; st.miss = ''; } else st.miss = `「${L.name}」は、点くか確かめた？ もう一度ためそう。`; draw(); }; ans.append(b); });
    }
    if (opt.onChange) opt.onChange({ ok: st.ok, tried: st.tried.size });
  }
  draw();
  return { get state() { return { ok: st.ok }; } };
}

// バッテリ液の量：各槽が UPPER〜LOWER のあいだか（量は例）
export function battLevelToy(host, opt = {}) {
  const low = Math.floor(Math.random() * 6);
  const lv = Array.from({ length: 6 }, (_, i) => i === low ? 0.12 : 0.45 + Math.random() * 0.35); // 0=LOWERより下 … 1=UPPER
  const st = { ok: false, miss: 0 };
  const wrap = el('div', 'toy'), info = el('div', 'toy-info');
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 200', role: 'img', 'aria-label': 'バッテリを横から見た絵。6つの槽' });
  wrap.append(svg, info); host.append(wrap);
  const X0 = 30, W = 50, TOP = 50, H = 110, UP = TOP + 18, LO = TOP + 70;
  function draw() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 200, rx: 14, class: 'toy-bg' }, svg);
    E('rect', { x: X0 - 6, y: TOP - 8, width: 6 * W + 12, height: H + 14, rx: 6, class: 'bl-case' }, svg);
    for (let i = 0; i < 6; i++) {
      const x = X0 + i * W, y = lv[i] < 0.2 ? LO + 18 : LO - (LO - UP) * lv[i]; // 少ない槽は LOWER より下
      const g = E('g', { class: 'bl-cell', 'data-i': i }, svg);
      E('rect', { x, y: TOP, width: W, height: H, class: 'bl-hit' }, g);
      E('rect', { x: x + 3, y, width: W - 6, height: TOP + H - y, class: 'bl-liq' + (st.ok && i === low ? ' low' : '') }, g);
      E('text', { x: x + W / 2, y: TOP + H + 22, class: 'toy-t s' }, svg).textContent = `${i + 1}`;
    }
    E('line', { x1: X0 - 10, y1: UP, x2: X0 + 6 * W + 10, y2: UP, class: 'bl-line' }, svg);
    E('line', { x1: X0 - 10, y1: LO, x2: X0 + 6 * W + 10, y2: LO, class: 'bl-line' }, svg);
    E('text', { x: X0 + 6 * W + 12, y: UP - 4, class: 'toy-t s', style: 'text-anchor:end' }, svg).textContent = 'UPPER';
    E('text', { x: X0 + 6 * W + 12, y: LO - 4, class: 'toy-t s', style: 'text-anchor:end' }, svg).textContent = 'LOWER';
    E('text', { x: 180, y: 28, class: 'toy-t s' }, svg).textContent = '液の量は例です';
    info.innerHTML = '';
    const p = el('p');
    p.textContent = st.ok ? `正解！ ${low + 1}番の槽が、LOWER（下限）より下です。液の量は、どの槽も UPPER と LOWER のあいだにあるかを見ます（車両を揺らすなどして見る）。少ないときは、整備管理者や整備工場に相談します。`
      : st.miss ? 'その槽は、UPPER と LOWER のあいだにあります。ほかを見よう。' : 'バッテリの6つの槽のうち、液が LOWER（下限）より少ない槽をタップしよう。';
    info.append(p);
    if (opt.onChange) opt.onChange({ ok: st.ok });
  }
  svg.addEventListener('click', e => { if (st.ok) return; const g = e.target.closest && e.target.closest('.bl-cell'); if (!g) return; if (Number(g.dataset.i) === low) st.ok = true; else st.miss++; draw(); });
  draw();
  return { get state() { return { ok: st.ok }; } };
}
