// 第2章：1つのシリンダーの4サイクル・ディーゼルを、クランクを回して動かす（SVG・自作の絵）
// 弁は、わかりやすくするため行程の区切りで開け閉めする（本物は区切りちょうどとはかぎらない：Honda R&D Technical Review 18-1 の吸気弁遅閉じ）
import { E } from './mech.js?v=2026.12.11-137';

export const STAGES = [
  { key: 'in', name: '吸気', from: 0, note: '吸気弁が開いて、ピストンが下がりながら空気だけを吸いこむ' },
  { key: 'comp', name: '圧縮', from: 180, note: '弁は両方閉じて、ピストンが上がり、空気をぎゅっと縮める（熱くなる）' },
  { key: 'pow', name: '膨張（燃焼）', from: 360, note: '熱くなった空気に燃料をふきこむと、自然に火がつき、燃えたガスがピストンを押し下げる' },
  { key: 'ex', name: '排気', from: 540, note: '排気弁が開いて、ピストンが上がりながら燃えたガスを押し出す' }
];
// クランク角（度。吸気のはじめの上死点を0）から行程を出す
export const stageAt = (deg) => STAGES[Math.floor((((deg % 720) + 720) % 720) / 180)];
export const valves = (deg) => { const k = stageAt(deg).key; return { intake: k === 'in', exhaust: k === 'ex' }; };

export function engineToy(host, opt = {}) {
  const st = { a: opt.start || 0, total: 0, seen: new Set([stageAt(opt.start || 0).key]), minY: 1e9, maxY: -1e9, bdc: false };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 400', role: 'img', 'aria-label': 'エンジンの1つのシリンダー' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  // 寸法
  const CX = 180, CY = 315, R = 42, L = 120, BORE = 120, TOP = 70; // クランク中心・クランク半径・コンロッド長さ・シリンダーの内幅・シリンダーの上
  const PH = 46; // ピストンの高さ
  const pinY = (deg) => { const t = deg * Math.PI / 180; return CY - (R * Math.cos(t) + Math.sqrt(L * L - Math.pow(R * Math.sin(t), 2))); }; // ピストンピンの高さ
  const TDC = pinY(0), BDC = pinY(180);
  // 動かない部分
  E('rect', { x: 0, y: 0, width: 360, height: 400, rx: 14, class: 'toy-bg' }, svg);
  const gas = E('rect', { x: CX - BORE / 2, y: TOP, width: BORE, height: 10, class: 'gas' }, svg);
  const spray = E('g', { class: 'spray' }, svg);
  [-26, -10, 10, 26].forEach(dx => E('path', { d: `M${CX} ${TOP + 4} L${CX + dx} ${TOP + 34}`, class: 'spray-l' }, spray));
  E('rect', { x: CX - BORE / 2 - 14, y: TOP, width: 14, height: BDC - PH / 2 - TOP + 40, class: 'wall' }, svg);
  E('rect', { x: CX + BORE / 2, y: TOP, width: 14, height: BDC - PH / 2 - TOP + 40, class: 'wall' }, svg);
  E('path', { d: `M${CX - BORE / 2 - 14} ${TOP} L${CX - BORE / 2 - 14} ${TOP - 26} L${CX + BORE / 2 + 14} ${TOP - 26} L${CX + BORE / 2 + 14} ${TOP} L${CX + 34} ${TOP} L${CX + 34} ${TOP - 4} L${CX + 12} ${TOP - 4} L${CX + 12} ${TOP} L${CX - 12} ${TOP} L${CX - 12} ${TOP - 4} L${CX - 34} ${TOP - 4} L${CX - 34} ${TOP} Z`, class: 'head' }, svg);
  // 吸気・排気の通り道（左上・右上）
  E('path', { d: `M10 ${TOP - 52} L${CX - 23} ${TOP - 52} L${CX - 23} ${TOP - 26}`, class: 'port in' }, svg);
  E('path', { d: `M${CX + 23} ${TOP - 26} L${CX + 23} ${TOP - 52} L350 ${TOP - 52}`, class: 'port ex' }, svg);
  const tIn = E('text', { x: 40, y: TOP - 30, class: 'toy-t s' }, svg); tIn.textContent = '空気';
  const tEx = E('text', { x: 318, y: TOP - 30, class: 'toy-t s' }, svg); tEx.textContent = '排気ガス';
  // 噴射ノズル（まん中）
  E('rect', { x: CX - 6, y: TOP - 40, width: 12, height: 40, rx: 3, class: 'injector' }, svg);
  // 弁
  const vIn = E('g', {}, svg), vEx = E('g', {}, svg);
  const valve = (g, x) => { E('line', { x1: x, y1: TOP - 50, x2: x, y2: TOP - 2, class: 'v-stem' }, g); E('path', { d: `M${x - 16} ${TOP} L${x + 16} ${TOP} L${x + 6} ${TOP - 8} L${x - 6} ${TOP - 8} Z`, class: 'v-head' }, g); };
  valve(vIn, CX - 23); valve(vEx, CX + 23);
  const lIn = E('text', { x: 55, y: TOP + 18, class: 'toy-t s' }, svg), lEx = E('text', { x: 305, y: TOP + 18, class: 'toy-t s' }, svg); // シリンダーの壁と重ならないように外側へ
  // 上死点・下死点の目もり
  const mark = (y, t) => { E('line', { x1: CX + BORE / 2 + 18, y1: y, x2: CX + BORE / 2 + 34, y2: y, class: 'dc' }, svg); E('text', { x: CX + BORE / 2 + 38, y: y + 5, class: 'toy-t s dc-t' }, svg).textContent = t; };
  mark(TDC - PH / 2, '上死点'); mark(BDC - PH / 2, '下死点');
  // 動く部分
  const crankBg = E('circle', { cx: CX, cy: CY, r: R + 22, class: 'crank-case' }, svg);
  const rod = E('line', { class: 'rod' }, svg);
  const piston = E('rect', { x: CX - BORE / 2 + 3, width: BORE - 6, height: PH, rx: 6, class: 'piston' }, svg);
  const crank = E('g', {}, svg);
  E('circle', { cx: 0, cy: 0, r: R + 14, class: 'crank-w' }, crank);
  E('circle', { cx: 0, cy: 0, r: 9, class: 'crank-c' }, crank);
  const pin = E('circle', { cx: 0, cy: -R, r: 8, class: 'crank-pin' }, crank);
  E('text', { x: 62, y: CY + 4, class: 'toy-t s' }, svg).textContent = 'クランク軸';
  const stageT = E('text', { x: CX, y: 392, class: 'toy-t big' }, svg);
  function draw() {
    const a = st.a, t = a * Math.PI / 180, py = pinY(a), px = CX + R * Math.sin(t), cy2 = CY - R * Math.cos(t);
    piston.setAttribute('y', py - PH / 2);
    rod.setAttribute('x1', CX); rod.setAttribute('y1', py); rod.setAttribute('x2', px); rod.setAttribute('y2', cy2);
    crank.setAttribute('transform', `translate(${CX} ${CY}) rotate(${a % 360})`);
    const S = stageAt(a), v = valves(a);
    vIn.setAttribute('transform', `translate(0 ${v.intake ? 12 : 0})`); vEx.setAttribute('transform', `translate(0 ${v.exhaust ? 12 : 0})`);
    lIn.textContent = '吸気弁：' + (v.intake ? '開' : '閉'); lEx.textContent = '排気弁：' + (v.exhaust ? '開' : '閉');
    lIn.setAttribute('class', 'toy-t s' + (v.intake ? ' open' : '')); lEx.setAttribute('class', 'toy-t s' + (v.exhaust ? ' open' : ''));
    // シリンダーの中のガスの色：空気（青）→ 縮めて熱い（だいだい）→ 燃える（赤）→ 燃えたガス（灰）
    const m = ((a % 720) + 720) % 720, k = (m % 180) / 180;
    gas.setAttribute('height', Math.max(4, py - PH / 2 - TOP));
    gas.setAttribute('class', 'gas ' + S.key + (S.key === 'pow' && k < 0.35 ? ' fire' : ''));
    spray.style.display = S.key === 'pow' && k < 0.18 ? '' : 'none';
    stageT.textContent = `${S.name}　（クランク ${Math.round(st.total)}度）`;
    info.innerHTML = '';
    const p1 = document.createElement('p'); p1.textContent = S.name + '：' + S.note;
    const p2 = document.createElement('p'); p2.className = 'small'; p2.textContent = `クランク軸を回した角度：${Math.round(st.total)}度（${(st.total / 360).toFixed(2).replace(/\.00$/, '')}回転）`;
    info.append(p1, p2);
    st.seen.add(S.key); st.minY = Math.min(st.minY, py); st.maxY = Math.max(st.maxY, py);
    if (Math.abs(py - BDC) < 1.5) st.bdc = true;
    if (opt.onChange) opt.onChange({ a: m, total: st.total, stage: S.key, seen: st.seen.size, bdc: st.bdc });
  }
  // クランクを指で回す（時計回りだけ進む。もどすときは「もとにもどす」）
  let drag = null;
  const pt = (e) => { const b = svg.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 360, (e.clientY - b.top) / b.height * 400]; };
  const ang = (p) => Math.atan2(p[0] - CX, -(p[1] - CY)) * 180 / Math.PI;
  svg.addEventListener('pointerdown', e => { const p = pt(e); if (Math.hypot(p[0] - CX, p[1] - CY) > R + 60) return; drag = ang(p); svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove', e => { if (drag == null) return; const a = ang(pt(e)); let d = a - drag; if (d > 180) d -= 360; if (d < -180) d += 360; drag = a; if (d > 0) { st.a += d; st.total += d; draw(); } });
  const end = () => { drag = null; }; svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  let anim = null;
  const go = (deg) => { if (anim) return; const from = st.a, f0 = st.total, t0 = performance.now(), dur = 900 * deg / 180;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); st.a = from + deg * k; st.total = f0 + deg * k; draw(); if (k < 1) anim = requestAnimationFrame(step); else anim = null; };
    anim = requestAnimationFrame(step); };
  const b1 = document.createElement('button'); b1.className = 'btn toy-b'; b1.textContent = '▶ 次の行程へ（半回転）'; b1.onclick = () => go(180);
  const b0 = document.createElement('button'); b0.className = 'btn toy-b'; b0.textContent = 'もとにもどす'; b0.onclick = () => { if (anim) { cancelAnimationFrame(anim); anim = null; } st.a = opt.start || 0; st.total = 0; draw(); };
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(b1, b0);
  const tip = document.createElement('p'); tip.className = 'small'; tip.textContent = '下の丸い所（クランク軸）を、指で時計回りに回しても動きます。図は、わかりやすくするため、行程の区切りで弁を開け閉めしています（本物のエンジンでは、弁を開け閉めする時期は、ちょうど区切りとはかぎりません）。';
  ctr.append(row, tip);
  draw();
  return { get state() { return { a: st.a, total: st.total }; }, go };
}
