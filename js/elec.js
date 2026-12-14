// 第6章：電気（24V＝12Vバッテリー2個の直列、スタータ、オルタネータ、充電警告灯）。SVG・自作の絵
import { E } from './mech.js?v=2026.12.11-135';

// 2つのバッテリーのつなぎ方：none / series（直列） / parallel（並列）
export const volts = (how) => how === 'series' ? 24 : how === 'parallel' ? 12 : 12;
export function battToy(host, opt = {}) {
  const st = { how: 'none', seen: new Set() };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 230', role: 'img', 'aria-label': 'バッテリー2個' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  const B = [{ x: 90, y: 120 }, { x: 250, y: 120 }];
  function batt(x, y, n) {
    E('rect', { x: x - 60, y: y - 34, width: 120, height: 68, rx: 8, class: 'b-body' }, svg);
    E('text', { x, y: y + 8, class: 'toy-t' }, svg).textContent = `12V（${n}）`;
    E('rect', { x: x - 44, y: y - 44, width: 18, height: 10, rx: 2, class: 'b-term plus' }, svg);
    E('rect', { x: x + 26, y: y - 44, width: 18, height: 10, rx: 2, class: 'b-term minus' }, svg);
    E('text', { x: x - 35, y: y - 50, class: 'toy-t s' }, svg).textContent = '＋';
    E('text', { x: x + 35, y: y - 50, class: 'toy-t s' }, svg).textContent = '−';
  }
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 230, rx: 14, class: 'toy-bg' }, svg);
    batt(B[0].x, B[0].y, 1); batt(B[1].x, B[1].y, 2);
    const P1 = [B[0].x - 35, B[0].y - 44], M1 = [B[0].x + 35, B[0].y - 44], P2 = [B[1].x - 35, B[1].y - 44], M2 = [B[1].x + 35, B[1].y - 44];
    const w = (a, b, up, cls) => E('path', { d: `M${a[0]} ${a[1]} L${a[0]} ${a[1] - up} L${b[0]} ${b[1] - up} L${b[0]} ${b[1]}`, class: 'b-wire ' + cls }, svg);
    let outP, outM;
    if (st.how === 'series') { w(M1, P2, 22, 'k'); outP = P1; outM = M2; }
    else if (st.how === 'parallel') { w(P1, P2, 34, 'r'); w(M1, M2, 22, 'k'); outP = P1; outM = M1; }
    else { outP = P1; outM = M1; }
    // テスター（下）
    E('rect', { x: 120, y: 176, width: 120, height: 44, rx: 10, class: 'f-panel' }, svg);
    E('text', { x: 180, y: 205, class: 'toy-t meter' }, svg).textContent = `${volts(st.how)}V`;
    E('path', { d: `M${outP[0]} ${outP[1] + 10} L${outP[0]} 160 L150 160 L150 176`, class: 'b-lead r' }, svg);
    E('path', { d: `M${outM[0]} ${outM[1] + 10} L${outM[0]} 168 L210 168 L210 176`, class: 'b-lead k' }, svg);
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = st.how === 'series' ? '直列：1つ目の−と2つ目の＋をつなぐと、12V＋12V＝24V。24Vの車は、この形です（12Vの車か24Vの車かは、取扱説明書で確かめます）。'
      : st.how === 'parallel' ? '並列：＋どうし、−どうしをつなぐと、電圧は12Vのまま（使える電気の量がふえる）。'
      : 'バッテリー1個は12V。2個のつなぎ方を選ぼう。';
    info.append(p);
    if (opt.onChange) opt.onChange({ how: st.how, seen: st.seen.size });
  }
  const lab = document.createElement('p'); lab.className = 'small'; lab.textContent = '2つのバッテリーのつなぎ方を選ぶ';
  const ch = document.createElement('div'); ch.className = 'seg';
  [['none', 'つながない'], ['series', '直列'], ['parallel', '並列']].forEach(([k, t]) => {
    const b = document.createElement('button'); b.className = 'seg-b' + (k === st.how ? ' on' : ''); b.textContent = t;
    b.onclick = () => { st.how = k; if (k !== 'none') st.seen.add(k); ch.querySelectorAll('.seg-b').forEach(x => x.classList.toggle('on', x === b)); draw(); };
    ch.append(b);
  });
  ctr.append(lab, ch);
  draw();
  return { get state() { return { ...st }; } };
}

// スタータでエンジンをかけ、オルタネータで充電する。broken：オルタネータがこわれている
export function chargeToy(host, opt = {}) {
  const st = { run: false, charge: 0.8, cranking: false, started: false, lamp: false, broken: !!opt.broken, t: null, rot: 0 };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 260', role: 'img', 'aria-label': 'スタータとオルタネータ' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 260, rx: 14, class: 'toy-bg' }, svg);
    // エンジンとフライホイール（リングギア）、スタータのピニオン
    E('rect', { x: 110, y: 30, width: 130, height: 90, rx: 10, class: 'c-engine' }, svg);
    E('text', { x: 175, y: 80, class: 'toy-t' }, svg).textContent = 'エンジン';
    const fw = E('g', { transform: `translate(175 160) rotate(${st.rot})` }, svg);
    E('circle', { cx: 0, cy: 0, r: 40, class: 'e-fly' }, fw); for (let k = 0; k < 24; k++) E('rect', { x: -3, y: -46, width: 6, height: 8, transform: `rotate(${k * 15})`, class: 'e-tooth' }, fw);
    E('line', { x1: 0, y1: 0, x2: 0, y2: -30, class: 'gear-mark' }, fw);
    E('text', { x: 175, y: 222, class: 'toy-t s' }, svg).textContent = 'フライホイール（リングギア）';
    const pin = E('g', { transform: `translate(${st.cranking ? 232 : 246} 160) rotate(${-st.rot * 4})` }, svg);
    E('circle', { cx: 0, cy: 0, r: 12, class: 'e-pin' }, pin); for (let k = 0; k < 8; k++) E('rect', { x: -2.5, y: -17, width: 5, height: 7, transform: `rotate(${k * 45})`, class: 'e-tooth' }, pin);
    E('rect', { x: 256, y: 144, width: 60, height: 32, rx: 6, class: 'e-starter' + (st.cranking ? ' on' : '') }, svg);
    E('text', { x: 286, y: 196, class: 'toy-t s' }, svg).textContent = 'スタータ';
    // オルタネータ（左上）とベルト
    E('circle', { cx: 60, cy: 60, r: 26, class: 'e-alt' + (st.run && !st.broken ? ' on' : '') + (st.broken ? ' bad' : '') }, svg);
    E('text', { x: 60, y: 104, class: 'toy-t s' }, svg).textContent = 'オルタネータ';
    E('path', { d: 'M60 34 L150 40 M60 86 L150 110', class: 'e-belt' }, svg);
    // バッテリー（左下）
    E('rect', { x: 20, y: 150, width: 80, height: 50, rx: 6, class: 'b-body' }, svg);
    E('rect', { x: 26, y: 192 - 36 * st.charge, width: 68 * 1, height: 36 * st.charge, rx: 3, class: 'e-level' + (st.charge < 0.3 ? ' low' : '') }, svg);
    E('text', { x: 60, y: 143, class: 'toy-t s' }, svg).textContent = 'バッテリー'; // 下のフライホイールの名前と重ならないように上へ
    // 充電警告灯
    E('rect', { x: 250, y: 20, width: 96, height: 50, rx: 10, class: 'f-panel' }, svg);
    E('circle', { cx: 272, cy: 45, r: 12, class: 'f-lampc' + (st.lamp ? ' red' : '') }, svg);
    E('rect', { x: 265, y: 40, width: 14, height: 10, rx: 1, class: 'c-ticon' }, svg);
    E('text', { x: 314, y: 50, class: 'toy-t gauge s' }, svg).textContent = st.lamp ? '点灯' : '消灯';
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = st.cranking ? 'スタータの小さな歯車が、フライホイールの大きな歯車を回しています。バッテリーから大きな電気を使います。'
      : st.lamp ? '充電警告灯が点きました。オルタネータが発電できず、バッテリーの電気が減っていきます（このまま走ると、電気が足りなくなります）。'
      : st.run ? 'エンジンがかかりました。エンジンの力で回るオルタネータが発電して、バッテリーを充電しています。'
      : '「スタータを回す」を押して、エンジンをかけよう。';
    info.append(p);
    if (opt.onChange) opt.onChange({ started: st.started, lamp: st.lamp, charge: st.charge });
  }
  const b = document.createElement('button'); b.className = 'btn toy-b'; b.textContent = 'スタータを回す（エンジンをかける）';
  b.onclick = () => {
    if (st.t || st.run) return; st.cranking = true; let k = 0;
    st.t = setInterval(() => { k++; st.rot += 12; st.charge = Math.max(0.1, st.charge - 0.012);
      if (k > 20) { st.cranking = false; st.run = true; st.started = true; if (st.broken) st.lamp = true; clearInterval(st.t);
        st.t = setInterval(() => { if (!svg.isConnected) { clearInterval(st.t); return; } st.rot += 18; st.charge = st.broken ? Math.max(0.05, st.charge - 0.006) : Math.min(0.95, st.charge + 0.006); draw(); }, 80); }
      draw(); }, 80);
  };
  const r = document.createElement('button'); r.className = 'btn toy-b'; r.textContent = 'エンジンを止める';
  r.onclick = () => { if (st.t) clearInterval(st.t); st.t = null; st.run = false; st.cranking = false; st.lamp = false; draw(); };
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(b, r); ctr.append(row);
  draw();
  return { get state() { return { ...st }; } };
}
