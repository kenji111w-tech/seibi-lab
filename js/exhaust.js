// 第5章：ターボ・DPF・尿素SCR（SVG・自作の絵）。表示や操作はメーカーごとにちがうので、ここは「しくみ」を見るための例。
import { E } from './mech.js?v=2026.12.11-66';

// ---------- ターボ ----------
export function turboToy(host, opt = {}) {
  const st = { gas: 0, hold: false, max: 0, t: null };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 250', role: 'img', 'aria-label': 'ターボ' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  let rot = 0;
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 250, rx: 14, class: 'toy-bg' }, svg);
    E('rect', { x: 120, y: 150, width: 120, height: 80, rx: 10, class: 'c-engine' }, svg);
    E('text', { x: 180, y: 196, class: 'toy-t' }, svg).textContent = 'エンジン';
    // 空気（左）：コンプレッサー → エンジン、排気（右）：エンジン → タービン → 外へ
    E('path', { d: 'M20 60 L120 60', class: 't-air' }, svg); E('path', { d: 'M100 60 L100 170 L120 170', class: 't-air' + (st.gas > 0.05 ? ' on' : '') }, svg);
    E('path', { d: 'M240 170 L260 170 L260 60', class: 't-ex' }, svg); E('path', { d: 'M260 60 L340 60', class: 't-ex' + (st.gas > 0.05 ? ' on' : '') }, svg);
    E('line', { x1: 130, y1: 60, x2: 230, y2: 60, class: 't-shaft' }, svg);
    const wheel = (x, cls) => { const g = E('g', { transform: `translate(${x} 60)` }, svg); E('circle', { cx: 0, cy: 0, r: 30, class: 't-house ' + cls }, g);
      const w = E('g', { transform: `rotate(${rot})` }, g); for (let k = 0; k < 6; k++) E('path', { d: 'M0 0 L22 -6 L22 6 Z', transform: `rotate(${k * 60})`, class: 't-blade' }, w); return g; };
    wheel(110, 'comp'); wheel(250, 'turb');
    E('text', { x: 110, y: 108, class: 'toy-t s' }, svg).textContent = 'コンプレッサー';
    E('text', { x: 250, y: 108, class: 'toy-t s' }, svg).textContent = 'タービン';
    E('text', { x: 180, y: 50, class: 'toy-t s' }, svg).textContent = '同じ軸';
    E('text', { x: 40, y: 48, class: 'toy-t s' }, svg).textContent = '空気';
    E('text', { x: 318, y: 48, class: 'toy-t s' }, svg).textContent = '排気ガス';
    // 押しこむ空気の量（つぶの数）
    const n = Math.round(st.gas * 8);
    for (let k = 0; k < n; k++) E('circle', { cx: 100, cy: 80 + k * 11, r: 3.5, class: 't-dot' }, svg);
    E('text', { x: 54, y: 230, class: 'toy-t s' }, svg).textContent = `送る空気：${['少ない', 'ふつう', '多い'][st.gas < 0.3 ? 0 : st.gas < 0.8 ? 1 : 2]}`;
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = st.gas < 0.05 ? '「アクセルをふむ」を押そう。' : '排気ガスがタービンを回し、同じ軸のコンプレッサーが空気をぎゅっと押しこみます。空気が多いほど、燃料も多く燃やせて、力が出ます。';
    info.append(p);
    if (opt.onChange) opt.onChange({ gas: st.gas, max: st.max });
  }
  function loop() { if (!svg.isConnected) { clearInterval(st.t); st.t = null; return; } st.gas = Math.max(0, Math.min(1, st.gas + (st.hold ? 0.04 : -0.03))); st.max = Math.max(st.max, st.gas); rot += 6 + st.gas * 40; draw(); if (!st.hold && st.gas <= 0) { clearInterval(st.t); st.t = null; } }
  // 押すたびに「ふむ」「はなす」が切りかわる（押し続けなくてよい）
  const b = document.createElement('button'); b.className = 'btn toy-b'; b.textContent = 'アクセルをふむ';
  b.onclick = () => { st.hold = !st.hold; b.textContent = st.hold ? 'アクセルをはなす' : 'アクセルをふむ'; b.classList.toggle('on', st.hold); if (!st.t) st.t = setInterval(loop, 60); };
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(b); ctr.append(row);
  draw();
  return { get state() { return { ...st }; } };
}

// ---------- DPF ----------
// mode: 'auto'（遠くまで走る → 自動再生がすむ） / 'city'（止まったり走ったり → 点滅 → 手動再生） / 'ignore'（点滅のまま走り続ける → 点灯）
export function dpfToy(host, opt = {}) {
  const mode = opt.mode || 'auto';
  const st = { soot: 0.2, lamp: 'off', regen: false, autoDone: false, manualDone: false, t: null };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 210', role: 'img', 'aria-label': 'DPF' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 210, rx: 14, class: 'toy-bg' }, svg);
    E('path', { d: 'M20 70 L90 70', class: 't-ex on' }, svg); E('path', { d: 'M270 70 L340 70', class: 't-ex' + (st.soot < 0.95 ? ' on' : '') }, svg);
    E('rect', { x: 90, y: 30, width: 180, height: 80, rx: 12, class: 'd-body' + (st.regen ? ' hot' : '') }, svg);
    for (let x = 102; x < 262; x += 12) E('line', { x1: x, y1: 40, x2: x, y2: 100, class: 'd-cell' }, svg);
    const n = Math.round(st.soot * 40);
    for (let k = 0; k < n; k++) E('circle', { cx: 104 + (k * 37) % 156, cy: 44 + (k * 23) % 54, r: 3.6, class: 'd-soot' }, svg);
    E('text', { x: 180, y: 128, class: 'toy-t s' }, svg).textContent = st.regen ? 'すすを燃やしています（再生中）' : 'DPF（すすをためるフィルタ）';
    E('text', { x: 40, y: 58, class: 'toy-t s' }, svg).textContent = '排気';
    // メーター
    const g = E('g', {}, svg);
    E('rect', { x: 20, y: 146, width: 320, height: 52, rx: 10, class: 'f-panel' }, g);
    E('text', { x: 40, y: 177, class: 'toy-t gauge' }, g).textContent = 'すす';
    E('rect', { x: 64, y: 166, width: 150, height: 12, rx: 6, class: 'c-gbar' }, g);
    E('rect', { x: 64, y: 166, width: 150 * st.soot, height: 12, rx: 6, class: 'd-fill' }, g);
    E('circle', { cx: 244, cy: 172, r: 13, class: 'f-lampc' + (st.lamp === 'on' ? ' amber' : st.lamp === 'blink' ? ' amber blink' : '') }, g);
    E('text', { x: 300, y: 177, class: 'toy-t gauge s' }, g).textContent = st.lamp === 'on' ? '点灯' : st.lamp === 'blink' ? '点滅' : '消灯';
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = st.lamp === 'on' ? 'ランプが点灯しました。ただちに整備工場に連絡します（このまま使うと、大きく力が落ちたり、エンジンが止まったりします）。'
      : st.lamp === 'blink' ? 'ランプが点滅：自動再生がすまなかった印です。手動再生が必要です（やり方・急ぐかどうかは、その車の取扱説明書で）。'
      : st.manualDone ? '手動再生で、すすを燃やしてきれいにしました。'
      : st.autoDone ? '走りながら、すすを自動で燃やしました（自動再生）。'
      : '走ると、排気のすすが DPF にたまっていきます。';
    info.append(p);
    if (opt.onChange) opt.onChange({ ...st, t: null });
  }
  const run = (fn) => { if (st.t) return; st.t = setInterval(() => { if (fn()) { clearInterval(st.t); st.t = null; } draw(); }, 90); };
  const bRun = document.createElement('button'); bRun.className = 'btn toy-b';
  bRun.textContent = mode === 'auto' ? '高速道路を長く走る' : mode === 'city' ? '止まったり走ったりする（近くを何度も）' : '点滅のまま走り続ける';
  bRun.onclick = () => {
    if (mode === 'auto') run(() => { if (!st.regen) { st.soot += 0.03; if (st.soot >= 0.7) st.regen = true; } else { st.soot -= 0.05; if (st.soot <= 0.1) { st.soot = 0.1; st.regen = false; st.autoDone = true; return true; } } });
    else if (mode === 'city') run(() => { st.soot += 0.03; if (st.soot >= 0.8) { st.soot = 0.8; st.lamp = 'blink'; return true; } });
    else run(() => { if (st.soot < 0.8) { st.soot += 0.03; return false; } st.lamp = 'blink'; st.soot = Math.min(1, st.soot + 0.015); if (st.soot >= 1) { st.lamp = 'on'; return true; } });
  };
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(bRun);
  if (mode === 'city') {
    const bM = document.createElement('button'); bM.className = 'btn toy-b'; bM.textContent = '安全な所に止めて、手動再生をする';
    bM.onclick = () => { if (st.lamp !== 'blink') return; st.lamp = 'off'; st.regen = true; run(() => { st.soot -= 0.05; if (st.soot <= 0.1) { st.soot = 0.1; st.regen = false; st.manualDone = true; return true; } }); };
    row.append(bM);
  }
  ctr.append(row);
  draw();
  return { get state() { return { ...st }; } };
}

// ---------- 尿素SCR ----------
export function ureaToy(host, opt = {}) {
  const st = { level: 0.12, warn: 'low', fixed: false, tried: false };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 200', role: 'img', 'aria-label': '尿素水タンク' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 200, rx: 14, class: 'toy-bg' }, svg);
    E('rect', { x: 40, y: 30, width: 110, height: 110, rx: 12, class: 'u-tank' }, svg);
    E('rect', { x: 46, y: 134 - 98 * st.level, width: 98, height: 98 * st.level, rx: 6, class: 'u-liq' + (st.warn === 'quality' ? ' bad' : '') }, svg);
    E('text', { x: 95, y: 160, class: 'toy-t s' }, svg).textContent = '尿素水タンク';
    const lamps = [['low', '残量'], ['system', '添加システム'], ['quality', '品質']];
    lamps.forEach(([k, name], i) => {
      const y = 44 + i * 42, on = st.warn === k;
      E('rect', { x: 180, y: y - 18, width: 160, height: 36, rx: 8, class: 'f-panel' }, svg);
      E('circle', { cx: 200, cy: y, r: 10, class: 'f-lampc' + (on ? ' amber' : '') }, svg);
      E('text', { x: 272, y: y + 5, class: 'toy-t gauge s' }, svg).textContent = name + 'の警告';
    });
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = st.warn === 'low' ? '尿素水が少なくなりました（残量の警告）。空になると走れなくなります。早めに補給しよう。'
      : st.warn === 'quality' ? '指定外の液を入れたので、品質の警告が点きました。取扱説明書を確認します（装置の故障や走行不能のおそれ）。'
      : 'メーカー指定の尿素水を補給しました。警告が消えました。';
    info.append(p);
    if (opt.onChange) opt.onChange({ fixed: st.fixed, tried: st.tried });
  }
  const b1 = document.createElement('button'); b1.className = 'btn toy-b'; b1.textContent = 'メーカー指定の尿素水を入れる';
  b1.onclick = () => { st.level = 0.9; st.warn = 'none'; st.fixed = true; draw(); };
  const b2 = document.createElement('button'); b2.className = 'btn toy-b'; b2.textContent = '水道の水を入れてみる';
  b2.onclick = () => { st.level = 0.9; st.warn = 'quality'; st.tried = true; st.fixed = false; draw(); };
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(b1, b2); ctr.append(row);
  draw();
  return { get state() { return { ...st }; } };
}
