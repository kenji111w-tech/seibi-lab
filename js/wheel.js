// 第9章：ホイール・ナット（作業の手順、マーキングでゆるみを見つける）とタイヤの日常点検。SVG・自作の絵
// 締め付けトルクの値は車ごとにちがうので使わない（「規定トルク」）。締め付けの順序の図も使わない。
import { E, svgPoint } from './mech.js?v=2026.12.11-68';

export const STEPS = ['清掃する（さび・ゴミ）', '潤滑剤を薄くぬる', '規定トルクで締める', '50〜100km 走る', '規定トルクで増し締め'];

function wheelSvg(svg, n, marks, opt = {}) {
  const cx = 180, cy = 120;
  E('circle', { cx, cy, r: 112, class: 'w-tire' }, svg);
  E('circle', { cx, cy, r: 88, class: 'w-disc' + (opt.rust ? ' rust' : '') }, svg);
  E('circle', { cx, cy, r: 22, class: 'w-hub' }, svg);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2, x = cx + 60 * Math.cos(a), y = cy + 60 * Math.sin(a);
    const g = E('g', { class: 'w-nut' + (opt.pick ? ' pick' : ''), 'data-i': i, transform: `translate(${x} ${y})` }, svg);
    const hex = []; for (let k = 0; k < 6; k++) { const b = k * Math.PI / 3; hex.push(`${13 * Math.cos(b)} ${13 * Math.sin(b)}`); }
    E('circle', { cx: 0, cy: 0, r: 22, class: 'w-hit' }, g);
    E('path', { d: 'M' + hex.join('L') + 'Z', class: 'w-hex' }, g);
    if (marks) { const r = marks[i]; // マーキング：ナットからホイールまで1本の線。ゆるむとずれる
      E('line', { x1: 0, y1: -4, x2: 0, y2: -16, class: 'w-mark', transform: `rotate(${(a * 180 / Math.PI + 90) + r})` }, g);
      E('line', { x1: 0, y1: -16, x2: 0, y2: -24, class: 'w-mark', transform: `rotate(${a * 180 / Math.PI + 90})` }, g); }
  }
}

// 作業の手順を、正しい順に押す
export function nutJobToy(host, opt = {}) {
  const st = { done: 0, miss: '' };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 240', role: 'img', 'aria-label': 'ホイール' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  const list = document.createElement('div'); list.className = 'choices';
  const order = STEPS.map((t, i) => i).sort(() => Math.random() - 0.5);
  function draw() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 240, rx: 14, class: 'toy-bg' }, svg);
    wheelSvg(svg, 10, null, { rust: st.done === 0 });
    E('text', { x: 180, y: 232, class: 'toy-t s' }, svg).textContent = st.done ? `できた手順：${st.done}/${STEPS.length}` : 'さびやゴミがついています';
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = st.done >= STEPS.length ? '手順どおりにできました。増し締めのあとも、日常点検でゆるみを確かめます。' : st.miss ? st.miss : 'タイヤを付けかえたあとの作業です。正しい順に、下のボタンを押そう。';
    info.append(p);
    list.querySelectorAll('.choice').forEach(b => { const i = Number(b.dataset.i); b.classList.toggle('right', i < st.done); b.disabled = i < st.done; });
    if (opt.onChange) opt.onChange({ done: st.done });
  }
  order.forEach(i => { const b = document.createElement('button'); b.className = 'btn choice'; b.dataset.i = i; b.textContent = STEPS[i];
    b.onclick = () => { if (i === st.done) { st.done++; st.miss = ''; } else st.miss = `「${STEPS[i]}」は、まだです。先にやることがあります。`; draw(); }; list.append(b); });
  ctr.append(list);
  draw();
  return { get state() { return { ...st }; } };
}

// マーキングで、ゆるんだナットを見つける
export function markToy(host, opt = {}) {
  const n = 10, st = { bad: Math.random() * n | 0, found: false, miss: 0 };
  const marks = Array.from({ length: n }, (_, i) => i === st.bad ? 50 : 0);
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 240', role: 'img', 'aria-label': 'マーキングしたホイール' });
  const info = document.createElement('div'); info.className = 'toy-info';
  wrap.append(svg, info); host.append(wrap);
  function draw() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 240, rx: 14, class: 'toy-bg' }, svg);
    wheelSvg(svg, n, marks, { pick: !st.found });
    if (st.found) { const a = (st.bad / n) * Math.PI * 2 - Math.PI / 2; E('circle', { cx: 180 + 60 * Math.cos(a), cy: 120 + 60 * Math.sin(a), r: 21, class: 'w-found' }, svg); }
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = st.found ? 'これです！ 線がずれているのは、ナットが回った（ゆるんだ）印です。そのまま走らず、整備管理者や整備工場に知らせて対処します（ボルトやナットのいたみがひどいときは交換）。'
      : st.miss ? 'そのナットの線は、まっすぐつながっています。ほかを見よう。' : '赤い線（マーキング）が、ナットとホイールでずれているナットを、タップしよう。';
    info.append(p);
    if (opt.onChange) opt.onChange({ found: st.found });
  }
  svg.addEventListener('click', e => {
    if (st.found) return;
    // ナットは輪にならんで小さいので、押した所にいちばん近いナットをえらぶ（中心から 34 以内）
    const p = svgPoint(svg, e); if (!p) return;
    let best = -1, bd = 34;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2, d = Math.hypot(p.x - (180 + 60 * Math.cos(a)), p.y - (120 + 60 * Math.sin(a))); if (d < bd) { bd = d; best = i; } }
    if (best < 0) return; if (best === st.bad) st.found = true; else st.miss++; draw();
  });
  draw();
  return { get state() { return { ...st }; } };
}
