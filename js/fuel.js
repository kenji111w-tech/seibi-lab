// 第3章：燃料の通り道（コモンレール式）。部品を流れの順にタップしてつなぐ／燃料を流す／フィルタの水抜き（SVG・自作の絵）
import { E } from './mech.js?v=2026.12.11-136';

// 部品（x,y は中心）。フィルタとフィードポンプの順番は車によってちがうので、「ポンプ」は1つにまとめて描く
export const FPARTS = [
  { id: 'tank', name: '燃料タンク', x: 62, y: 300, w: 92, h: 64 },
  { id: 'filter', name: '燃料フィルタ', x: 62, y: 178, w: 56, h: 70 },
  { id: 'pump', name: 'サプライポンプ', x: 180, y: 300, w: 92, h: 56 },
  { id: 'rail', name: 'コモンレール', x: 230, y: 178, w: 170, h: 26 },
  { id: 'inj', name: 'インジェクタ', x: 230, y: 92, w: 170, h: 40 }
];
export const FLOW = ['tank', 'filter', 'pump', 'rail', 'inj'];

export function fuelToy(host, opt = {}) {
  const mode = opt.mode || 'order';
  const st = { done: mode !== 'order' ? FLOW.length : 0, miss: 0, water: mode === 'water' ? 1 : 0, drained: false, flowing: mode === 'flow' };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 360', role: 'img', 'aria-label': '燃料の通り道' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  const P = Object.fromEntries(FPARTS.map(p => [p.id, p]));
  // 管の道すじ（つないだ所だけ描く）
  const pipe = (a, b) => {
    const A = P[a], B = P[b];
    if (a === 'tank') return `M${A.x + 18} ${A.y - A.h / 2} L${A.x + 18} ${B.y + B.h / 2}`; // ドレンの栓をよけて少し右
    if (a === 'filter') return `M${A.x} ${A.y - A.h / 2} L${A.x} ${A.y - A.h / 2 - 16} L${A.x + 52} ${A.y - A.h / 2 - 16} L${A.x + 52} ${B.y} L${B.x - B.w / 2} ${B.y}`;
    if (a === 'pump') return `M${A.x + A.w / 2} ${A.y} L${B.x} ${A.y} L${B.x} ${B.y + B.h / 2}`;
    return [-60, -20, 20, 60].map(dx => `M${A.x + dx} ${A.y - A.h / 2} L${A.x + dx} ${B.y + 20}`).join(' '); // レールから4本のインジェクタへ
  };
  const highSide = (a) => a === 'pump' || a === 'rail';
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 360, rx: 14, class: 'toy-bg' }, svg);
    // エンジンの頭（インジェクタが刺さる所）
    E('rect', { x: 130, y: 20, width: 200, height: 36, rx: 6, class: 'f-engine' }, svg);
    E('text', { x: 230, y: 43, class: 'toy-t s' }, svg).textContent = 'エンジン（シリンダー4つ）';
    // つながった管
    for (let i = 0; i < st.done - 1; i++) {
      const a = FLOW[i], b = FLOW[i + 1];
      E('path', { d: pipe(a, b), class: 'f-pipe' + (highSide(a) ? ' high' : '') }, svg);
      if (st.flowing) E('path', { d: pipe(a, b), class: 'f-flow' + (highSide(a) ? ' high' : '') }, svg);
    }
    // もどり（プレッシャーリミッター → タンク）：流すときだけ点線で
    if (st.flowing && st.done === FLOW.length) {
      E('path', { d: `M${P.rail.x + P.rail.w / 2} ${P.rail.y} L345 ${P.rail.y} L345 345 L${P.tank.x} 345 L${P.tank.x} ${P.tank.y + P.tank.h / 2}`, class: 'f-ret' }, svg);
      E('text', { x: 300, y: 338, class: 'toy-t s' }, svg).textContent = 'もどり';
    }
    // 部品
    FPARTS.forEach((p, k) => {
      const idx = FLOW.indexOf(p.id), on = idx < st.done, next = mode === 'order' && idx === st.done;
      const g = E('g', { class: 'f-part' + (on ? ' on' : '') + (next ? ' next' : ''), 'data-id': p.id }, svg);
      if (p.id === 'inj') {
        [-60, -20, 20, 60].forEach(dx => { E('rect', { x: p.x + dx - 7, y: p.y - 30, width: 14, height: 48, rx: 4, class: 'f-body' }, g); E('path', { d: `M${p.x + dx - 4} ${p.y - 30} L${p.x + dx} ${p.y - 40} L${p.x + dx + 4} ${p.y - 30} Z`, class: 'f-tip' }, g); });
        E('rect', { x: p.x - p.w / 2, y: p.y - p.h / 2 - 6, width: p.w, height: p.h + 12, class: 'f-hit' }, g);
      } else {
        E('rect', { x: p.x - p.w / 2, y: p.y - p.h / 2, width: p.w, height: p.h, rx: p.id === 'rail' ? 13 : 10, class: 'f-body' }, g);
        if (p.id === 'filter') { // フィルタの底にたまった水
          const wh = st.water * 22; if (wh > 0) E('rect', { x: p.x - p.w / 2 + 4, y: p.y + p.h / 2 - 4 - wh, width: p.w - 8, height: wh, rx: 4, class: 'f-water' }, g);
          E('rect', { x: p.x - 6, y: p.y + p.h / 2, width: 12, height: 10, rx: 2, class: 'f-drain' }, g);
        }
        if (p.id === 'pump') E('circle', { cx: p.x, cy: p.y, r: 14, class: 'f-wheel' }, g);
        if (p.id === 'tank') E('rect', { x: p.x - p.w / 2 + 6, y: p.y - 6, width: p.w - 12, height: p.h / 2, rx: 4, class: 'f-fuel' }, g);
      }
      // 名前は、管と重ならない所へ（インジェクタは左、コモンレールは左下）
      const lx = p.id === 'inj' ? 125 : p.id === 'rail' ? 182 : p.x;
      const ly = p.id === 'inj' ? p.y + 4 : p.id === 'rail' ? p.y + 32 : p.y + p.h / 2 + (p.id === 'filter' ? 26 : 18);
      E('text', { x: lx, y: ly, class: 'toy-t f-lab' }, g).textContent = p.name;
      if (next) E('text', { x: p.x, y: p.y + 5, class: 'toy-t f-q' }, g).textContent = '？';
    });
    // 圧力の目じるし
    if (st.flowing && st.done === FLOW.length) {
      E('text', { x: 138, y: 250, class: 'toy-t s low' }, svg).textContent = '低い圧力';
      E('text', { x: 300, y: 225, class: 'toy-t s high' }, svg).textContent = 'とても高い圧力';
    }
    // 警告灯（水がたまったとき）
    if (mode === 'water') {
      const lit = st.water > 0.5;
      const g = E('g', { class: 'f-lamp' + (lit ? ' lit' : '') }, svg);
      E('rect', { x: 250, y: 250, width: 96, height: 70, rx: 10, class: 'f-panel' }, g);
      E('circle', { cx: 298, cy: 278, r: 16, class: 'f-lampc' }, g);
      E('path', { d: 'M298 268 C292 276 290 280 290 283 A8 8 0 0 0 306 283 C306 280 304 276 298 268 Z', class: 'f-drop' }, g);
      E('text', { x: 298, y: 312, class: 'toy-t s' }, g).textContent = lit ? '警告灯：点灯' : '警告灯：消灯';
    }
    // 説明
    info.innerHTML = '';
    const p1 = document.createElement('p');
    if (mode === 'order') p1.textContent = st.done < FLOW.length ? `燃料が流れる順に、部品をタップしよう（${st.done}/${FLOW.length}）` : 'つながった！ 燃料タンクから、シリンダーの中まで。';
    else if (mode === 'water') p1.textContent = st.drained ? '水を抜きました。警告灯が消えました。' : '燃料フィルタの底に、水がたまっています（青い所）。';
    else p1.textContent = '燃料が流れています。サプライポンプから先は、とても高い圧力です。';
    info.append(p1);
    if (st.miss) { const q = document.createElement('p'); q.className = 'small'; q.textContent = 'ちがう部品をタップしたので、順番を考えてみよう。燃料はタンクから出ます。'; info.append(q); }
    if (opt.onChange) opt.onChange({ done: st.done, drained: st.drained, flowing: st.flowing });
  }
  svg.addEventListener('click', e => {
    if (mode !== 'order' || st.done >= FLOW.length) return;
    const g = e.target.closest && e.target.closest('.f-part'); if (!g) return;
    if (g.dataset.id === FLOW[st.done]) { st.done++; st.miss = 0; if (st.done === FLOW.length) st.flowing = true; } else st.miss++;
    draw();
  });
  if (mode === 'water') {
    const b = document.createElement('button'); b.className = 'btn toy-b'; b.textContent = '下のドレン（水を抜く栓）をゆるめて、水を抜く';
    b.onclick = () => { if (st.drained) return; let k = 0; const t = setInterval(() => { k++; st.water = Math.max(0, 1 - k / 10); if (k >= 10) { clearInterval(t); st.drained = true; } draw(); }, 90); };
    const row = document.createElement('div'); row.className = 'toy-btns'; row.append(b); ctr.append(row);
  }
  draw();
  return { get state() { return { done: st.done, drained: st.drained }; } };
}
