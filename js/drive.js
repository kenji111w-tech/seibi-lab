// 第7章：力を伝える（クラッチ・変速機・プロペラシャフト・デフ）。SVG・自作の絵。ギア比の数は例。
import { E } from './mech.js?v=2026.12.11-110';

export const GEARS = [{ n: '1速', r: 4 }, { n: '2速', r: 2 }, { n: '3速', r: 1 }]; // 例の変速比（回転を何分の1にするか）
export const FINAL = 4; // 例：デフでの減速

export function driveToy(host, opt = {}) {
  const st = { clutch: false, gear: 0, rot: 0, wheel: 0, tried: new Set(), moved: false, t: null };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 250', role: 'img', 'aria-label': '力が伝わる道すじ' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  const ratio = () => GEARS[st.gear].r * FINAL;
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 250, rx: 14, class: 'toy-bg' }, svg);
    // 上から見た図：左がエンジン（前）、右が後輪
    const box = (x, w, t, cls, ty = 105) => { E('rect', { x, y: 70, width: w, height: 60, rx: 8, class: 'v-box ' + (cls || '') }, svg); E('text', { x: x + w / 2, y: ty, class: 'toy-t s' }, svg).textContent = t; };
    box(6, 60, 'エンジン'); box(70, 58, 'クラッチ', st.clutch ? 'on' : 'off'); box(132, 58, `変速機`, '', 96);
    E('text', { x: 161, y: 118, class: 'toy-t s' }, svg).textContent = GEARS[st.gear].n;
    const on = st.clutch;
    E('line', { x1: 190, y1: 100, x2: 262, y2: 100, class: 'v-shaft' + (on ? ' on' : '') }, svg);
    E('text', { x: 222, y: 146, class: 'toy-t s' }, svg).textContent = 'プロペラシャフト';
    E('circle', { cx: 284, cy: 100, r: 22, class: 'v-diff' }, svg); E('text', { x: 284, y: 105, class: 'toy-t s' }, svg).textContent = 'デフ';
    E('line', { x1: 284, y1: 78, x2: 284, y2: 36, class: 'v-shaft' + (on ? ' on' : '') }, svg); E('line', { x1: 284, y1: 122, x2: 284, y2: 164, class: 'v-shaft' + (on ? ' on' : '') }, svg);
    [24, 176].forEach(y => { const g = E('g', { transform: `translate(284 ${y + 2})` }, svg); E('rect', { x: -26, y: -12, width: 52, height: 24, rx: 6, class: 'v-tire' }, g);
      const k = ((st.wheel * 8) % 52 + 52) % 52; E('line', { x1: -26 + k, y1: -12, x2: -26 + k, y2: 12, class: 'v-tread' }, g); });
    E('text', { x: 330, y: 105, class: 'toy-t s' }, svg).textContent = '後輪';
    // エンジンの回る印
    const eg = E('g', { transform: `translate(41 160) rotate(${st.rot})` }, svg); E('circle', { cx: 0, cy: 0, r: 14, class: 'e-fly' }, eg); E('line', { x1: 0, y1: 0, x2: 0, y2: -12, class: 'gear-mark' }, eg);
    E('text', { x: 66, y: 165, class: 'toy-t s', style: 'text-anchor:start' }, svg).textContent = 'エンジンは回っている';
    // 比べる数（例）
    const r = ratio();
    E('rect', { x: 20, y: 206, width: 320, height: 36, rx: 8, class: 'f-panel' }, svg);
    E('text', { x: 180, y: 229, class: 'toy-t gauge s' }, svg).textContent = on ? `後輪：速さ ${r}分の1・力 ${r}倍（例）` : 'クラッチが切れている（力が伝わらない）';
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = !on ? 'クラッチを切っている（ペダルをふんでいる）ので、エンジンは回っていても、タイヤには力が伝わりません。' :
      st.gear === 0 ? '1速：大きく減速するので、タイヤはゆっくり回り、大きな力で重い荷物を動かせます（発進向き）。' :
      st.gear === GEARS.length - 1 ? `${GEARS[st.gear].n}：減速が小さいので、タイヤは速く回ります。そのかわり力は小さめ（速く走るとき向き）。` : `${GEARS[st.gear].n}：1速と${GEARS[GEARS.length - 1].n}のあいだ。`;
    info.append(p);
    if (opt.onChange) opt.onChange({ clutch: st.clutch, moved: st.moved, tried: st.tried.size });
  }
  st.t = setInterval(() => { if (!svg.isConnected) { clearInterval(st.t); return; } st.rot += 30; if (st.clutch) { st.wheel += 30 / ratio() * 0.2 * 4; st.moved = true; } draw(); }, 80);
  const c = document.createElement('button'); c.className = 'btn toy-b'; c.textContent = 'クラッチをつなぐ（ペダルをはなす）';
  c.onclick = () => { st.clutch = !st.clutch; c.textContent = st.clutch ? 'クラッチを切る（ペダルをふむ）' : 'クラッチをつなぐ（ペダルをはなす）'; c.classList.toggle('on', st.clutch); draw(); };
  const lab = document.createElement('p'); lab.className = 'small'; lab.textContent = 'ギアを選ぶ（本物はクラッチを切ってから変える。ここでは見るだけ）';
  const ch = document.createElement('div'); ch.className = 'seg';
  GEARS.forEach((g, i) => { const b = document.createElement('button'); b.className = 'seg-b' + (i === st.gear ? ' on' : ''); b.textContent = g.n;
    b.onclick = () => { st.gear = i; if (st.clutch) st.tried.add(i); ch.querySelectorAll('.seg-b').forEach(x => x.classList.toggle('on', x === b)); draw(); }; ch.append(b); });
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(c);
  ctr.append(row, lab, ch);
  draw();
  return { get state() { return { ...st }; } };
}

// デフ：まっすぐ／右カーブ／左カーブで、左右の後輪の回転を比べる（左右の平均＝デフの回転）
export const DIFF = { straight: [1, 1], right: [1.5, 0.5], left: [0.5, 1.5] }; // [左, 右] デフ1回転あたり（例）
export function diffToy(host, opt = {}) {
  const st = { mode: 'straight', seen: new Set(['straight']), a: 0, t: null };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 230', role: 'img', 'aria-label': 'デフ' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 230, rx: 14, class: 'toy-bg' }, svg);
    const [l, r] = DIFF[st.mode];
    // 道（カーブ）
    const road = st.mode === 'straight' ? 'M180 220 L180 10' : st.mode === 'right' ? 'M180 220 Q180 60 340 40' : 'M180 220 Q180 60 20 40';
    E('path', { d: road, class: 'v-road' }, svg);
    E('circle', { cx: 180, cy: 150, r: 18, class: 'v-diff' }, svg); E('text', { x: 180, y: 155, class: 'toy-t s' }, svg).textContent = 'デフ';
    E('line', { x1: 110, y1: 150, x2: 250, y2: 150, class: 'v-shaft on' }, svg);
    const wheel = (x, k, name) => { const g = E('g', { transform: `translate(${x} 150) rotate(${st.a * k})` }, svg); E('circle', { cx: 0, cy: 0, r: 32, class: 'v-tirec' }, g); E('line', { x1: 0, y1: 0, x2: 0, y2: -26, class: 'gear-mark' }, g);
      E('text', { x, y: 204, class: 'toy-t s' }, svg).textContent = `${name}：${k}回転`; };
    wheel(78, l, '左'); wheel(282, r, '右');
    E('text', { x: 180, y: 120, class: 'toy-t s' }, svg).textContent = 'デフ：1回転';
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = st.mode === 'straight' ? 'まっすぐ：左右とも同じだけ回ります。' : `${st.mode === 'right' ? '右' : '左'}カーブ：外側（${st.mode === 'right' ? '左' : '右'}）の方が長い道のりを走るので、多く回ります。左右の平均（${(l + r) / 2}回転）は、デフの回転と同じです。`;
    info.append(p);
    if (opt.onChange) opt.onChange({ seen: st.seen.size, mode: st.mode });
  }
  st.t = setInterval(() => { if (!svg.isConnected) { clearInterval(st.t); return; } st.a += 6; draw(); }, 60);
  const ch = document.createElement('div'); ch.className = 'seg';
  [['straight', 'まっすぐ'], ['right', '右カーブ'], ['left', '左カーブ']].forEach(([k, t]) => { const b = document.createElement('button'); b.className = 'seg-b' + (k === st.mode ? ' on' : ''); b.textContent = t;
    b.onclick = () => { st.mode = k; st.seen.add(k); ch.querySelectorAll('.seg-b').forEach(x => x.classList.toggle('on', x === b)); draw(); }; ch.append(b); });
  const lab = document.createElement('p'); lab.className = 'small'; lab.textContent = '走る道を選ぶ（後輪を上から見た図。数は例）';
  ctr.append(lab, ch);
  draw();
  return { get state() { return { ...st }; } };
}
