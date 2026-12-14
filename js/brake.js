// 第8章：エアブレーキ（コンプレッサ→タンク→ブレーキ・バルブ→ブレーキ・チャンバ→ドラム）、タンクの水抜き、排気ブレーキ。SVG・自作の絵
// 空気圧の数値は車ごとにちがうので使わない（圧力計の「範囲」で表す）
import { E } from './mech.js?v=2026.12.11-132';

export function airToy(host, opt = {}) {
  const st = { run: false, p: 0.1, press: false, applied: false, released: false, water: opt.water ? 1 : 0, drained: false, hiss: 0, t: null };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 260', role: 'img', 'aria-label': 'エアブレーキ' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  const OK = [0.6, 0.9]; // 圧力計の「範囲」（例）
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 260, rx: 14, class: 'toy-bg' }, svg);
    const pipe = (d, on) => E('path', { d, class: 'a-pipe' + (on ? ' on' : '') }, svg);
    pipe('M70 70 L130 70', st.run); pipe('M210 70 L250 70 L250 120', st.p > 0.2); pipe('M250 160 L250 200 L210 200', st.press && st.p > 0.2);
    // コンプレッサ
    E('circle', { cx: 46, cy: 70, r: 24, class: 'c-pump' + (st.run ? ' spin' : '') }, svg); E('text', { x: 46, y: 112, class: 'toy-t s' }, svg).textContent = 'コンプレッサ';
    // タンク（中の水）
    E('rect', { x: 130, y: 46, width: 80, height: 48, rx: 22, class: 'a-tank' }, svg);
    if (st.water > 0) E('rect', { x: 140, y: 86 - 10 * st.water, width: 60, height: 10 * st.water, rx: 4, class: 'f-water' }, svg);
    E('rect', { x: 164, y: 94, width: 12, height: 10, rx: 2, class: 'f-drain' }, svg);
    E('text', { x: 170, y: 36, class: 'toy-t s' }, svg).textContent = 'エア・タンク';
    // 圧力計
    const g = E('g', { transform: 'translate(300 70)' }, svg);
    E('circle', { cx: 0, cy: 0, r: 36, class: 'a-gauge' }, g);
    const arc = (a0, a1, cls) => { const r = 28, p0 = [r * Math.cos(a0), r * Math.sin(a0)], p1 = [r * Math.cos(a1), r * Math.sin(a1)]; E('path', { d: `M${p0[0]} ${p0[1]} A${r} ${r} 0 0 1 ${p1[0]} ${p1[1]}`, class: cls }, g); };
    const ang = (v) => Math.PI * (0.75 + 1.5 * v);
    arc(ang(OK[0]), ang(OK[1]), 'a-ok');
    const a = ang(st.p); E('line', { x1: 0, y1: 0, x2: 24 * Math.cos(a), y2: 24 * Math.sin(a), class: 'a-needle' }, g);
    E('text', { x: 0, y: 54, class: 'toy-t s' }, g).textContent = '空気圧力計';
    // ブレーキ・バルブ（ペダル）
    E('rect', { x: 232, y: 120, width: 36, height: 40, rx: 6, class: 'a-valve' + (st.press ? ' on' : '') }, svg);
    E('text', { x: 304, y: 180, class: 'toy-t s' }, svg).textContent = 'ブレーキ・バルブ';
    if (st.hiss > 0) E('text', { x: 196, y: 144, class: 'toy-t f' }, svg).textContent = 'プシュー';
    // ブレーキ・チャンバとドラム
    E('rect', { x: 150, y: 184, width: 60, height: 32, rx: 8, class: 'a-chamber' + (st.press && st.p > 0.2 ? ' on' : '') }, svg);
    E('line', { x1: 150, y1: 200, x2: 112 - (st.press && st.p > 0.2 ? 8 : 0), y2: 200, class: 'a-rod' }, svg);
    E('text', { x: 180, y: 236, class: 'toy-t s' }, svg).textContent = 'ブレーキ・チャンバ';
    E('circle', { cx: 70, cy: 200, r: 34, class: 'a-drum' + (st.press && st.p > 0.2 ? ' on' : '') }, svg);
    E('text', { x: 70, y: 250, class: 'toy-t s' }, svg).textContent = 'ドラム';
    info.innerHTML = '';
    const p = document.createElement('p');
    const inRange = st.p >= OK[0];
    p.textContent = opt.water ? (st.drained ? 'タンクの水を抜きました。空気の中の水分は、タンクの底にたまります。日常点検で確かめます。' : 'エア・タンクの底に水がたまっています（青い所）。下のドレン・コックを開いて抜こう。')
      : !st.run ? '「エンジンをかける」を押そう。コンプレッサが空気をタンクへためます。'
      : !inRange ? '空気圧力が上がっています。圧力計の緑の範囲に入るまで待とう。'
      : st.press ? 'ペダルをふむと、タンクの空気がブレーキ・チャンバへ送られ、ロッドを押してドラムのブレーキがかかります。'
      : st.released ? 'ペダルを離すと、チャンバの空気がブレーキ・バルブから外へ出ます（排気音）。日常点検では、この音が正常かを聞きます。'
      : '空気圧力が範囲に入りました。ブレーキ・ペダルをふもう。';
    info.append(p);
    if (opt.onChange) opt.onChange({ run: st.run, ok: inRange, applied: st.applied, released: st.released, drained: st.drained });
  }
  const loop = () => { if (!svg.isConnected) { clearInterval(st.t); return; } if (st.run && st.p < 0.8) st.p = Math.min(0.8, st.p + 0.02); if (st.hiss > 0) st.hiss--; draw(); };
  const row = document.createElement('div'); row.className = 'toy-btns';
  if (opt.water) {
    const d = document.createElement('button'); d.className = 'btn toy-b'; d.textContent = 'ドレン・コックを開く';
    d.onclick = () => { if (st.drained) return; let k = 0; const t = setInterval(() => { k++; st.water = Math.max(0, 1 - k / 10); if (k >= 10) { clearInterval(t); st.drained = true; } draw(); }, 90); };
    row.append(d);
  } else {
    const b = document.createElement('button'); b.className = 'btn toy-b'; b.textContent = 'エンジンをかける';
    b.onclick = () => { if (st.run) return; st.run = true; st.t = setInterval(loop, 100); draw(); };
    const pd = document.createElement('button'); pd.className = 'btn toy-b'; pd.textContent = 'ブレーキ・ペダルをふむ';
    pd.onclick = () => { if (!st.run || st.p < OK[0]) { draw(); return; }
      st.press = !st.press; pd.textContent = st.press ? 'ペダルを離す' : 'ブレーキ・ペダルをふむ'; pd.classList.toggle('on', st.press);
      if (st.press) { st.applied = true; st.p = Math.max(0.1, st.p - 0.08); } else if (st.applied) { st.released = true; st.hiss = 12; } draw(); };
    row.append(b, pd);
  }
  ctr.append(row);
  draw();
  return { get state() { return { ...st }; } };
}

// 長い下り坂：フットブレーキだけ／排気ブレーキも使う。ブレーキの熱を比べる（数は例）
export function slopeToy(host, opt = {}) {
  const st = { ex: false, heat: 0, pos: 0, done: new Set(), fade: false, t: null };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 220', role: 'img', 'aria-label': '下り坂' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 220, rx: 14, class: 'toy-bg' }, svg);
    E('path', { d: 'M10 40 L350 150 L350 210 L10 210 Z', class: 's-hill' }, svg);
    const x = 48 + st.pos * 270, y = 40 + (x - 10) * 110 / 340 - 13; // トラックが枠からはみ出さず、坂の上にのるように
    const tr = E('g', { transform: `translate(${x} ${y}) rotate(18)` }, svg);
    E('rect', { x: -30, y: -20, width: 44, height: 24, rx: 3, class: 's-box' }, tr); E('rect', { x: 14, y: -14, width: 18, height: 18, rx: 3, class: 's-cab' }, tr);
    E('circle', { cx: -20, cy: 6, r: 6, class: 'v-tire' }, tr); E('circle', { cx: 22, cy: 6, r: 6, class: 'v-tire' }, tr);
    // ブレーキの熱
    E('rect', { x: 20, y: 172, width: 200, height: 36, rx: 8, class: 'f-panel' }, svg);
    E('text', { x: 62, y: 195, class: 'toy-t gauge s' }, svg).textContent = 'ブレーキの熱';
    E('rect', { x: 106, y: 184, width: 104, height: 12, rx: 6, class: 'c-gbar' }, svg);
    E('rect', { x: 106, y: 184, width: 104 * st.heat, height: 12, rx: 6, class: 's-heat' + (st.heat > 0.8 ? ' hot' : '') }, svg);
    if (st.fade) E('text', { x: 290, y: 195, class: 'toy-t f' }, svg).textContent = 'ききが悪い！';
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = st.fade ? 'フットブレーキだけで長い下り坂を下ると、ブレーキが熱くなりすぎて、ききが悪くなることがあります（フェード）。'
      : st.pos >= 1 && st.ex ? '排気ブレーキがエンジンの力で減速を助けたので、フットブレーキの熱は少なくすみました。'
      : '長い下り坂を下ります。排気ブレーキを入れるかどうか選んでから、「坂を下る」を押そう。';
    info.append(p);
    if (opt.onChange) opt.onChange({ done: st.done.size });
  }
  const run = () => { if (st.t) return; st.pos = 0; st.heat = 0; st.fade = false; const mode = st.ex ? 'ex' : 'foot';
    st.t = setInterval(() => { if (!svg.isConnected) { clearInterval(st.t); return; } st.pos += 0.02; st.heat = Math.min(1, st.heat + (st.ex ? 0.007 : 0.022));
      if (st.heat >= 0.95) st.fade = true; if (st.pos >= 1) { st.pos = 1; clearInterval(st.t); st.t = null; st.done.add(mode); } draw(); }, 70); };
  const ex = document.createElement('button'); ex.className = 'btn toy-b'; ex.textContent = '排気ブレーキ：切';
  ex.onclick = () => { if (st.t) return; st.ex = !st.ex; ex.textContent = '排気ブレーキ：' + (st.ex ? '入' : '切'); ex.classList.toggle('on', st.ex); st.pos = 0; st.heat = 0; st.fade = false; draw(); };
  const go = document.createElement('button'); go.className = 'btn toy-b'; go.textContent = '坂を下る'; go.onclick = run;
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(ex, go); ctr.append(row);
  draw();
  return { get state() { return { ...st }; } };
}
