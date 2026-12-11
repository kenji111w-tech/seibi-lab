// 見てさわる仕組み（てこ・レンチ・歯車）。絵はすべてSVGで、自分で描いている。
const NS = 'http://www.w3.org/2000/svg';
export function E(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const fmt = (x) => (Math.round(x * 100) / 100).toString();

// ---------- 歯車 ----------
export const MOD = 5; // 歯1枚の大きさ（ピッチ円の半径＝MOD×歯数÷2）
export const gearR = (n) => MOD * n / 2;
// 歯車の形（中心0,0、歯がn枚。1枚目の歯は右向き＝0度）
export function gearPath(n) {
  const r = gearR(n), ra = r + MOD * 0.9, rf = r - MOD * 1.1, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, t = Math.PI * 2 / n;
    const seq = [[rf, a - t * 0.5], [rf, a - t * 0.27], [ra, a - t * 0.14], [ra, a + t * 0.14], [rf, a + t * 0.27]];
    seq.forEach(([rr, aa]) => pts.push([rr * Math.cos(aa), rr * Math.sin(aa)]));
  }
  return 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
}
// 歯車を並べる（となりどうしがかみ合う位置。1つ目の左端から右へ）
export function layoutGears(ns, x0 = 30, y = 0) {
  const out = []; let x = x0 + gearR(ns[0]) + MOD;
  ns.forEach((n, i) => {
    if (i) x += gearR(ns[i - 1]) + gearR(n);
    out.push({ n, x, y });
  });
  return out;
}
// 1つ目の角度（度・時計回りが＋）から、それぞれの歯車の角度を出す。
// かみ合う相手は逆向きに回り、速さは歯数に反比例する。かみ合う所（右の歯車から見て180度）で、歯がすき間に入るように位相を合わせる
export function gearAngles(ns, a1) {
  const out = [a1];
  for (let i = 1; i < ns.length; i++) out.push(180 - 180 / ns[i] - out[i - 1] * ns[i - 1] / ns[i]);
  return out;
}
// 最後の歯車が何回転するか（＋は1つ目と同じ向き）
export const lastTurns = (ns, turns) => turns * ns[0] / ns[ns.length - 1] * ((ns.length - 1) % 2 ? -1 : 1);

// 歯車の見てさわる。opt: { teeth:[n1,n2,...], choose: [候補] (2つ目の歯数を選べる), onChange(state) }
export function gearToy(host, opt) {
  let ns = opt.teeth.slice();
  const st = { a: 0, turns: 0 }; // 1つ目の歯車の回した角度（度）
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', role: 'img', 'aria-label': '歯車' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  let G = [], gEls = [];
  const H = () => 2 * (gearR(Math.max(...ns)) + MOD * 2) + 48;
  function build() {
    svg.innerHTML = '';
    G = layoutGears(ns, 20, 0);
    const W = 360, h = H(); const total = G[G.length - 1].x + gearR(ns[ns.length - 1]) + MOD + 20;
    const dx = (W - total) / 2; G.forEach(g => { g.x += dx; g.y = (h - 40) / 2 + 4; });
    svg.setAttribute('viewBox', `0 0 ${W} ${h}`);
    E('rect', { x: 0, y: 0, width: W, height: h, rx: 14, class: 'toy-bg' }, svg);
    const lowRow = [];
    gEls = G.map((g, i) => {
      const grp = E('g', { class: 'gear' + (i === 0 ? ' drive' : '') }, svg);
      E('path', { d: gearPath(g.n), class: 'gear-body' }, grp);
      E('circle', { cx: 0, cy: 0, r: Math.max(6, gearR(g.n) * 0.22), class: 'gear-hub' }, grp);
      // 回ったのがわかる目じるし（中心から外への線と丸）
      E('line', { x1: 0, y1: 0, x2: gearR(g.n) - MOD * 2, y2: 0, class: 'gear-mark' }, grp);
      E('circle', { cx: gearR(g.n) - MOD * 2, cy: 0, r: 4.5, class: 'gear-dot' }, grp);
      // 名前は歯車の下に。となりと近いときは、1段ずらして重ならないように
      const near = i > 0 && G[i].x - G[i - 1].x < 120, row = near && !(lowRow[i - 1]) ? 1 : 0; lowRow[i] = row;
      const lab = E('text', { x: g.x, y: h - 24 + row * 17, class: 'gear-lab' }, svg); lab.textContent = `${i === 0 ? '回す' : i === G.length - 1 ? '回される' : 'あいだ'}（歯${g.n}）`;
      return grp;
    });
    draw();
  }
  function draw() {
    const as = gearAngles(ns, st.a);
    gEls.forEach((el, i) => el.setAttribute('transform', `translate(${G[i].x} ${G[i].y}) rotate(${as[i]})`));
    const r = st.a / 360, rl = lastTurns(ns, r);
    const dirW = (v) => Math.abs(v) < 1e-9 ? '' : v > 0 ? '（時計回り）' : '（反時計回り）';
    info.innerHTML = '';
    const p1 = document.createElement('p'); p1.textContent = `回す歯車：${fmt(Math.abs(r))}回転${dirW(r)}`;
    const p2 = document.createElement('p'); p2.textContent = `回される歯車：${fmt(Math.abs(rl))}回転${dirW(rl)}`;
    info.append(p1, p2);
    if (opt.onChange) opt.onChange({ ns: ns.slice(), turns: r, lastTurns: rl });
  }
  // 1つ目の歯車を指で回す
  let drag = null;
  const pt = (e) => { const b = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal; return [(e.clientX - b.left) / b.width * vb.width, (e.clientY - b.top) / b.height * vb.height]; };
  const ang = (p) => Math.atan2(p[1] - G[0].y, p[0] - G[0].x) * 180 / Math.PI;
  svg.addEventListener('pointerdown', e => { const p = pt(e); if (Math.hypot(p[0] - G[0].x, p[1] - G[0].y) > gearR(ns[0]) + 30) return; drag = ang(p); svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove', e => { if (drag == null) return; const a = ang(pt(e)); let d = a - drag; if (d > 180) d -= 360; if (d < -180) d += 360; st.a += d; drag = a; draw(); });
  const end = () => { drag = null; };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  // 指で回しにくい人のためのボタン
  let anim = null;
  const spin = (deg) => { if (anim) return; const from = st.a, t0 = performance.now(), dur = 1400;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); st.a = from + deg * (1 - Math.pow(1 - k, 2)); draw(); if (k < 1) anim = requestAnimationFrame(step); else anim = null; };
    anim = requestAnimationFrame(step); };
  const b1 = document.createElement('button'); b1.className = 'btn toy-b'; b1.textContent = '↻ 1回転させる'; b1.onclick = () => spin(360);
  const b0 = document.createElement('button'); b0.className = 'btn toy-b'; b0.textContent = 'もとにもどす'; b0.onclick = () => { if (anim) { cancelAnimationFrame(anim); anim = null; } st.a = 0; draw(); };
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(b1, b0); ctr.append(row);
  if (opt.choose) {
    const lab = document.createElement('p'); lab.className = 'small'; lab.textContent = '回される歯車の歯の数を選ぶ';
    const ch = document.createElement('div'); ch.className = 'seg';
    opt.choose.forEach(n => { const b = document.createElement('button'); b.className = 'seg-b' + (ns[ns.length - 1] === n ? ' on' : ''); b.textContent = n + '枚';
      b.onclick = () => { ns[ns.length - 1] = n; st.a = 0; ch.querySelectorAll('.seg-b').forEach(x => x.classList.toggle('on', x === b)); build(); }; ch.append(b); });
    ctr.append(lab, ch);
  }
  build();
  return { get state() { return { ns: ns.slice(), turns: st.a / 360 }; }, spin };
}

// ---------- てこ ----------
// 左のおもり（重さ load N、支点から a マス）を、右の手で押さえる。押す場所（支点から b マス）を選ぶと、いる力がわかる
export function leverToy(host, opt) {
  const load = opt.load, a = opt.a; let b = opt.b0 || 1;
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 200', role: 'img', 'aria-label': 'てこ' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  const X0 = 180, U = 32, Y = 120; // 支点の位置、1マスの長さ、棒の高さ
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 200, rx: 14, class: 'toy-bg' }, svg);
    E('rect', { x: X0 - 5 * U - 6, y: Y - 6, width: 10 * U + 12, height: 12, rx: 5, class: 'lever-bar' }, svg);
    for (let k = -5; k <= 5; k++) if (k) E('line', { x1: X0 + k * U, y1: Y - 6, x2: X0 + k * U, y2: Y + 6, class: 'lever-tick' }, svg);
    E('path', { d: `M${X0} ${Y + 6} L${X0 - 18} ${Y + 40} L${X0 + 18} ${Y + 40} Z`, class: 'lever-pivot' }, svg);
    E('text', { x: X0, y: Y + 58, class: 'toy-t' }, svg).textContent = '支点';
    // おもり
    const wx = X0 - a * U;
    E('rect', { x: wx - 22, y: Y - 52, width: 44, height: 44, rx: 6, class: 'lever-w' }, svg);
    E('text', { x: wx, y: Y - 24, class: 'toy-t w' }, svg).textContent = load + 'N';
    E('text', { x: wx, y: Y + 30, class: 'toy-t s' }, svg).textContent = `支点から${a}`;
    // 押す所（えらんだ所）と、押せる場所の候補
    for (let k = 1; k <= 5; k++) {
      const x = X0 + k * U, g = E('g', { class: 'lever-spot' + (k === b ? ' on' : ''), 'data-k': k }, svg);
      E('circle', { cx: x, cy: Y, r: 13, class: 'spot' }, g);
      E('text', { x, y: Y + 5, class: 'toy-t n' }, g).textContent = k;
    }
    const F = load * a / b, len = Math.min(70, 12 + F / load * 34), x = X0 + b * U;
    E('path', { d: `M${x} ${Y - 18 - len} L${x} ${Y - 20}`, class: 'arrow' }, svg);
    E('path', { d: `M${x - 7} ${Y - 30} L${x} ${Y - 18} L${x + 7} ${Y - 30}`, class: 'arrow-h' }, svg);
    E('text', { x, y: Y - 24 - len, class: 'toy-t f' }, svg).textContent = fmt(F) + 'N';
    info.innerHTML = '';
    const p = document.createElement('p'); p.textContent = `押す場所：支点から${b}　→　いる力：${fmt(F)}N`;
    const q = document.createElement('p'); q.className = 'small'; q.textContent = `左：${load}N × ${a} ＝ ${load * a}　　右：${fmt(F)}N × ${b} ＝ ${fmt(F * b)}（同じだとつり合う）`;
    info.append(p, q);
    if (opt.onChange) opt.onChange({ b, F });
  }
  svg.addEventListener('click', e => {
    // 丸は小さいので、押した所にいちばん近い丸をえらぶ（棒の高さのまわり ±40 の帯の中）
    const p = svgPoint(svg, e); if (!p || Math.abs(p.y - Y) > 40) return;
    const k = Math.round((p.x - X0) / U); if (k >= 1 && k <= 5) { b = k; draw(); }
  });
  draw();
  return { get state() { return { b, F: load * a / b }; } };
}

// ---------- レンチ（トルク） ----------
// ナットを、同じトルクで締めるのにいる力を、レンチの長さで比べる
export function wrenchToy(host, opt) {
  const T = opt.torque; let L = opt.lens[0];
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 170', role: 'img', 'aria-label': 'レンチ' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 170, rx: 14, class: 'toy-bg' }, svg);
    const cx = 50, cy = 80, px = 520 * L; // 0.5mで260px
    const hex = []; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; hex.push([cx + 18 * Math.cos(a), cy + 18 * Math.sin(a)]); }
    E('path', { d: 'M' + hex.map(p => p.join(' ')).join('L') + 'Z', class: 'nut' }, svg);
    E('circle', { cx, cy, r: 26, class: 'wr-head' }, svg);
    E('rect', { x: cx, y: cy - 8, width: px, height: 16, rx: 8, class: 'wr-bar' }, svg);
    E('circle', { cx, cy, r: 8, class: 'nut-c' }, svg);
    const F = T / L, len = Math.min(70, 10 + F / (T / opt.lens[opt.lens.length - 1]) * 12), x = cx + px - 10;
    E('path', { d: `M${x} ${cy - 14 - len} L${x} ${cy - 14}`, class: 'arrow' }, svg);
    E('path', { d: `M${x - 7} ${cy - 24} L${x} ${cy - 12} L${x + 7} ${cy - 24}`, class: 'arrow-h' }, svg);
    E('text', { x, y: cy - 20 - len, class: 'toy-t f' }, svg).textContent = fmt(F) + 'N';
    E('line', { x1: cx, y1: cy + 34, x2: cx + px - 10, y2: cy + 34, class: 'dim' }, svg);
    E('text', { x: cx + (px - 10) / 2, y: cy + 54, class: 'toy-t s' }, svg).textContent = `長さ ${L}m`;
    info.innerHTML = '';
    const p = document.createElement('p'); p.textContent = `トルク ${T}N・m で締めるには　→　${fmt(F)}N の力`;
    const q = document.createElement('p'); q.className = 'small'; q.textContent = `トルク＝力×長さ　→　力＝${T}÷${L}＝${fmt(F)}N`;
    info.append(p, q);
    if (opt.onChange) opt.onChange({ L, F });
  }
  const lab = document.createElement('p'); lab.className = 'small'; lab.textContent = 'レンチの長さを選ぶ';
  const ch = document.createElement('div'); ch.className = 'seg';
  opt.lens.forEach(l => { const b = document.createElement('button'); b.className = 'seg-b' + (l === L ? ' on' : ''); b.textContent = l + 'm';
    b.onclick = () => { L = l; ch.querySelectorAll('.seg-b').forEach(x => x.classList.toggle('on', x === b)); draw(); }; ch.append(b); });
  ctr.append(lab, ch);
  draw();
  return { get state() { return { L, F: T / L }; } };
}

// 押した点を SVG の座標（viewBox）に直す。小さな部品を「いちばん近いもの」で選ぶときに使う
export function svgPoint(svg, e) { const m = svg.getScreenCTM(); if (!m) return null; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return { x: p.x, y: p.y }; }
