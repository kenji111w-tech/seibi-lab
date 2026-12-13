// 第4章：冷却（ウォーターポンプ・サーモスタット・ラジエータ・水温計）と潤滑（オイルパン・ポンプ・フィルタ・油圧警告灯）
// 温度や圧力の数字は車によってちがうので使わない。水温計は C（冷たい）〜 H（熱い）で表す。
import { E } from './mech.js?v=2026.12.11-123';

export function coolToy(host, opt = {}) {
  const st = { run: false, temp: 0, open: false, opened: false, low: !!opt.low, lamp: false, lampSeen: false, t: null };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 300', role: 'img', 'aria-label': '冷却のしくみ' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 300, rx: 14, class: 'toy-bg' }, svg);
    const hot = st.temp;
    // エンジン（左）
    E('rect', { x: 20, y: 70, width: 120, height: 130, rx: 10, class: 'c-engine', style: `fill:${mix(hot)}` }, svg);
    E('text', { x: 80, y: 140, class: 'toy-t' }, svg).textContent = 'エンジン';
    // ラジエータ（右）とファン
    const R = E('g', {}, svg);
    E('rect', { x: 240, y: 50, width: 70, height: 170, rx: 6, class: 'c-rad' }, R);
    for (let y = 62; y < 214; y += 10) E('line', { x1: 246, y1: y, x2: 304, y2: y, class: 'c-fin' }, R);
    E('text', { x: 275, y: 238, class: 'toy-t s' }, svg).textContent = 'ラジエータ';
    const fan0 = E('g', { transform: 'translate(330 135)' }, svg), fan = E('g', { class: 'c-blades' + (st.run ? ' spin' : '') }, fan0); // 外の g で位置、中の g を回す
    for (let k = 0; k < 4; k++) E('ellipse', { cx: 0, cy: -11, rx: 5, ry: 11, transform: `rotate(${k * 90})`, class: 'c-blade' }, fan);
    E('text', { x: 336, y: 172, class: 'toy-t s' }, svg).textContent = 'ファン';
    // サーモスタット（上の出口）とウォーターポンプ（下の入口）
    const flowTo = st.run && st.open && !st.low, flowBy = st.run && !st.open;
    E('path', { d: 'M140 90 L200 90', class: 'c-pipe' + (st.run ? ' on' : '') }, svg);
    E('path', { d: 'M200 90 L240 90', class: 'c-pipe' + (flowTo ? ' on' : '') }, svg);
    E('path', { d: 'M240 190 L140 190', class: 'c-pipe' + (flowTo || flowBy ? ' on' : '') }, svg);
    E('path', { d: 'M200 98 L200 182', class: 'c-pipe by' + (flowBy ? ' on' : '') }, svg); // ラジエータを通らない近道
    if (st.run) [['M140 90 L200 90', 1], ['M200 90 L240 90', flowTo], ['M240 190 L140 190', flowTo || flowBy], ['M200 98 L200 182', flowBy]].forEach(([d, on]) => { if (on) E('path', { d, class: 'c-flow' }, svg); });
    const th = E('g', {}, svg);
    E('rect', { x: 188, y: 78, width: 24, height: 24, rx: 4, class: 'c-thermo' + (st.open ? ' open' : '') }, th);
    E('text', { x: 200, y: 70, class: 'toy-t s' }, svg).textContent = 'サーモスタット';
    E('text', { x: 200, y: 95, class: 'toy-t n' }, th).textContent = st.open ? '開' : '閉';
    E('circle', { cx: 160, cy: 190, r: 12, class: 'c-pump' + (st.run ? ' spin' : '') }, svg);
    E('text', { x: 160, y: 218, class: 'toy-t s' }, svg).textContent = 'ウォーターポンプ';
    // 水温計と警告灯（下）
    const g = E('g', {}, svg);
    E('rect', { x: 20, y: 240, width: 200, height: 50, rx: 10, class: 'f-panel' }, g);
    E('text', { x: 36, y: 270, class: 'toy-t gauge' }, g).textContent = 'C';
    E('text', { x: 164, y: 270, class: 'toy-t gauge' }, g).textContent = 'H';
    E('rect', { x: 50, y: 260, width: 104, height: 10, rx: 5, class: 'c-gbar' }, g);
    E('rect', { x: 132, y: 260, width: 22, height: 10, rx: 3, class: 'c-gred' }, g);
    E('circle', { cx: 52 + hot * 100, cy: 265, r: 7, class: 'c-gneedle' }, g);
    E('circle', { cx: 196, cy: 265, r: 13, class: 'f-lampc' + (st.lamp ? ' red' : '') }, g);
    E('path', { d: 'M196 255 L196 270 M191 262 L201 262', class: 'c-ticon' }, g);
    E('text', { x: 290, y: 270, class: 'toy-t s' }, svg).textContent = st.lamp ? '高水温警告灯：点灯' : '';
    if (st.low) E('text', { x: 275, y: 40, class: 'toy-t f' }, svg).textContent = '冷却水が少ない！';
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = !st.run ? '「エンジンをかける」を押そう。' : st.lamp ? '水温が高すぎます（オーバーヒート）。冷却水が少なく、熱を運べません。' : !st.open ? '冷たいうちは、サーモスタットが閉じて、冷却水はラジエータを通らずにエンジンへもどります（早くあたたまる）。' : 'あたたまったので、サーモスタットが開きました。冷却水がラジエータを通って冷やされます。';
    info.append(p);
    if (opt.onChange) opt.onChange({ run: st.run, opened: st.opened, lamp: st.lamp });
  }
  function tick() {
    const target = st.low ? 1.02 : 0.62;
    st.temp = Math.min(1, st.temp + (st.temp < target ? 0.03 : 0));
    if (!st.low && st.temp > 0.45) { st.open = true; st.opened = true; }
    if (st.low && st.temp > 0.45) st.open = true;
    st.lamp = st.temp >= 0.86;
    draw();
    if (st.temp >= target || st.temp >= 1) { clearInterval(st.t); st.t = null; }
  }
  const b = document.createElement('button'); b.className = 'btn toy-b'; b.textContent = 'エンジンをかける';
  b.onclick = () => { if (st.run) return; st.run = true; draw(); st.t = setInterval(tick, 120); };
  const r = document.createElement('button'); r.className = 'btn toy-b'; r.textContent = 'もとにもどす';
  r.onclick = () => { if (st.t) clearInterval(st.t); Object.assign(st, { run: false, temp: 0, open: false, lamp: false, t: null }); draw(); };
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(b, r); ctr.append(row);
  draw();
  return { get state() { return { ...st }; } };
}
const mix = (k) => { const a = [214, 230, 245], b = [242, 140, 110]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`; };

export function oilToy(host, opt = {}) {
  const st = { run: false, level: opt.low ? 0.15 : 1, lamp: false, topped: false };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 300', role: 'img', 'aria-label': '潤滑のしくみ' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 300, rx: 14, class: 'toy-bg' }, svg);
    E('rect', { x: 60, y: 30, width: 200, height: 120, rx: 10, class: 'c-engine' }, svg);
    E('text', { x: 160, y: 62, class: 'toy-t' }, svg).textContent = 'エンジンの各部';
    E('text', { x: 160, y: 84, class: 'toy-t s' }, svg).textContent = '（クランク軸・ピストンなど）';
    // オイルパン
    E('path', { d: 'M60 170 L260 170 L245 230 L75 230 Z', class: 'o-pan' }, svg);
    const lv = st.level, top = 228 - 50 * lv;
    E('path', { d: `M${70 + (228 - top) * 0.25} ${top} L${250 - (228 - top) * 0.25} ${top} L245 228 L75 228 Z`, class: 'o-oil' }, svg);
    E('text', { x: 160, y: 250, class: 'toy-t s' }, svg).textContent = 'オイルパン';
    const ok = st.run && lv > 0.4;
    const path = 'M120 210 L120 190 L300 190 L300 110 L260 110';
    E('path', { d: path, class: 'o-pipe' + (ok ? ' on' : '') }, svg);
    if (ok) E('path', { d: path, class: 'c-flow oil' }, svg);
    E('circle', { cx: 210, cy: 190, r: 12, class: 'c-pump' + (st.run ? ' spin' : '') }, svg);
    E('text', { x: 210, y: 164, class: 'toy-t s' }, svg).textContent = 'オイルポンプ';
    E('rect', { x: 288, y: 130, width: 24, height: 40, rx: 6, class: 'o-filter' }, svg);
    E('text', { x: 300, y: 122, class: 'toy-t s' }, svg).textContent = 'フィルタ';
    if (ok) [100, 160, 220].forEach(x => E('path', { d: `M${x} 152 L${x} 168`, class: 'o-drip' }, svg));
    // 油圧警告灯
    const g = E('g', {}, svg);
    E('rect', { x: 20, y: 258, width: 200, height: 36, rx: 10, class: 'f-panel' }, g);
    E('circle', { cx: 44, cy: 276, r: 11, class: 'f-lampc' + (st.lamp ? ' red' : '') }, g);
    E('path', { d: 'M36 280 L52 280 L52 274 L40 274 Z M52 274 L56 270', class: 'c-ticon' }, g);
    E('text', { x: 130, y: 281, class: 'toy-t s', style: 'fill:#dfe4ea;stroke:none' }, g).textContent = st.lamp ? '油圧警告灯：点灯' : st.run ? '油圧警告灯：消灯' : '';
    info.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = !st.run ? '「エンジンをかける」を押そう。' : st.lamp ? 'オイルが少なく、ポンプが吸えません。油圧が下がり、油圧警告灯が点きました。' : 'オイルポンプがオイルパンのオイルを吸い、フィルタでゴミをこして、エンジンの各部へ送ります。オイルはまたオイルパンへ落ちてもどります。';
    info.append(p);
    if (opt.onChange) opt.onChange({ run: st.run, lamp: st.lamp, topped: st.topped });
  }
  const b = document.createElement('button'); b.className = 'btn toy-b'; b.textContent = 'エンジンをかける';
  b.onclick = () => { st.run = true; st.lamp = st.level <= 0.4; draw(); };
  const row = document.createElement('div'); row.className = 'toy-btns'; row.append(b);
  if (opt.low) {
    const f = document.createElement('button'); f.className = 'btn toy-b'; f.textContent = 'エンジンを止めて、オイルを足す';
    f.onclick = () => { st.run = false; st.lamp = false; st.level = 1; st.topped = true; draw(); };
    row.append(f);
  }
  ctr.append(row);
  draw();
  return { get state() { return { ...st }; } };
}
