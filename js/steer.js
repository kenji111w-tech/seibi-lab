// 第12章 かじ取りとばね：見てさわる（自作の絵。数値は仕組みを見るための例）
import { E, svgPoint } from './mech.js?v=2026.12.11-123';
// 押した所に部品がなくても、近く（28 以内）にある部品をえらぶ（小さい部品も押しやすく）
function nearPart(svg, e) {
  const g = e.target.closest && e.target.closest('.st-part'); if (g) return g;
  const pt = svgPoint(svg, e); if (!pt) return null;
  let best = null, bd = 28;
  svg.querySelectorAll('.st-part').forEach(q => { const b = q.getBBox(); const dx = Math.max(b.x - pt.x, 0, pt.x - (b.x + b.width)), dy = Math.max(b.y - pt.y, 0, pt.y - (b.y + b.height)); const d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = q; } });
  return best;
}

const btn = (text, on, cls = '') => { const b = document.createElement('button'); b.className = 'btn toy-b ' + cls; b.textContent = text; b.onclick = on; return b; };

// かじ取りの部品（説明は国土交通省「自動車の点検及び整備に関する手引」の定期点検の項目から）
export const SPARTS = {
  wheel: ['ハンドル', '運転する人が回す所。点検では、直進中に振れたり左右に取られたりしないか、操作が重くないか・戻りがよいか、がたや遊びの量を見ます。'],
  box: ['ギヤ・ボックス', 'ハンドルの回る動きを、ロッドやアームを動かす力に変える所。点検では、オイル漏れと、フレームとの取付けの緩みを見ます。'],
  rod: ['ロッド・アーム類', '力をタイヤの向きを変える所まで伝える棒と腕。点検では、手で揺すって、連結部の遊び・取付部のゆるみ・曲がり・割ピンの欠けを見ます。'],
  knuckle: ['ナックル', 'タイヤを支えて、向きを変える所。キング・ピンやボール・ジョイントにがたがないかを見ます。'],
  tie: ['タイ・ロッド（ロッド・アーム類）', '左右のタイヤをつないで、いっしょに向きを変える棒。これもロッド・アーム類の1つです。'],
};

// ハンドルを回すと、前のタイヤの向きが変わる。play モードでは、連結部の「がた」で遊びが大きくなる
export function steerToy(host, opt = {}) {
  const play = opt.mode === 'play';
  const st = { h: 0, left: false, right: false, loose: false, sawPlay: false, fixed: false, tap: '' };
  const GAP = 60; // がたがあるときの遊び（例）
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 300', role: 'img', 'aria-label': 'かじ取り装置を上から見た絵' });
  const btns = document.createElement('div'); btns.className = 'toy-btns';
  const btns2 = document.createElement('div'); btns2.className = 'toy-btns';
  const info = document.createElement('div'); info.className = 'toy-info';
  wrap.append(svg, btns, btns2, info); host.append(wrap);
  const turn = (d) => { st.h = Math.max(-120, Math.min(120, st.h + d)); if (st.h <= -60) st.left = true; if (st.h >= 60) st.right = true; if (st.loose && st.h !== 0 && Math.abs(st.h) <= GAP) st.sawPlay = true; st.tap = ''; draw(); };
  btns.append(btn('◀ 左へ回す', () => turn(-30)), btn('まっすぐ', () => { st.h = 0; st.tap = ''; draw(); }), btn('右へ回す ▶', () => turn(30)));
  const looseBtn = btn('', () => { st.loose = !st.loose; if (!st.loose && st.sawPlay) st.fixed = true; st.h = 0; st.tap = ''; draw(); });
  if (play) btns2.append(looseBtn); else btns2.hidden = true;
  const wheelAngle = () => { const g = st.loose ? GAP : 0, a = Math.abs(st.h) <= g ? 0 : (Math.abs(st.h) - g) * Math.sign(st.h); return a * 0.25; };
  function part(id, g) { g.setAttribute('class', 'st-part' + (st.tap === id ? ' on' : '')); g.dataset.id = id; return g; }
  function draw() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 300, rx: 14, class: 'toy-bg' }, svg);
    E('text', { x: 180, y: 24, class: 'toy-t s' }, svg).textContent = '上から見た前の車軸（車の前は上）';
    const wa = wheelAngle(), kx = [110, 250], ky = 110;
    // フレーム
    E('rect', { x: 150, y: 40, width: 60, height: 230, rx: 6, class: 'st-frame' }, svg);
    // タイヤ（ナックルを中心に向きを変える）
    kx.forEach((x, i) => {
      const cx = i ? x + 50 : x - 50;
      const g = E('g', { transform: `rotate(${wa} ${x} ${ky})` }, svg);
      E('rect', { x: cx - 16, y: ky - 40, width: 32, height: 80, rx: 8, class: 'st-tire' }, g);
      E('line', { x1: x, y1: ky, x2: cx, y2: ky, class: 'st-axle' }, g);
      // ナックル・アーム（後ろへのびる腕）
      E('line', { x1: x, y1: ky, x2: x + (i ? -14 : 14), y2: ky + 40, class: 'st-rod' }, g);
    });
    // ナックル（タップ）
    kx.forEach(x => { const g = part('knuckle', E('g', {}, svg)); E('circle', { cx: x, cy: ky, r: 11, class: 'st-joint' }, g); E('circle', { cx: x, cy: ky, r: 27, class: 'st-hit' }, g); });
    // タイ・ロッド（左右をつなぐ）：腕の先の位置を計算
    const tip = (x, i) => { const r = wa * Math.PI / 180, dx = i ? -14 : 14, dy = 40; return [x + dx * Math.cos(r) - dy * Math.sin(r), ky + dx * Math.sin(r) + dy * Math.cos(r)]; };
    const [ax, ay] = tip(kx[0], 0), [bx, by] = tip(kx[1], 1);
    const tg = part('tie', E('g', {}, svg)); E('line', { x1: ax, y1: ay, x2: bx, y2: by, class: 'st-rod' }, tg); E('line', { x1: ax, y1: ay, x2: bx, y2: by, class: 'st-hit-l' }, tg);
    // ギヤ・ボックスと、左のナックルへのロッド
    const gb = part('box', E('g', {}, svg)); E('rect', { x: 64, y: 196, width: 52, height: 34, rx: 6, class: 'st-box' }, gb);
    const arm = st.h * 0.12;
    const rg = part('rod', E('g', {}, svg));
    E('line', { x1: 90, y1: 196, x2: ax - 4 + arm * 0.3, y2: ay + 2, class: 'st-rod' }, rg);
    E('line', { x1: 90, y1: 196, x2: ax - 4 + arm * 0.3, y2: ay + 2, class: 'st-hit-l' }, rg);
    if (st.loose) { E('circle', { cx: ax, cy: ay, r: 12, class: 'st-loose' }, svg); E('text', { x: ax + 30, y: ay - 14, class: 'toy-t f' }, svg).textContent = 'がた'; }
    // ハンドル（左下。回した角度で回る）
    const hw = part('wheel', E('g', {}, svg));
    E('line', { x1: 90, y1: 230, x2: 90, y2: 246, class: 'st-shaft' }, hw);
    const hg = E('g', { transform: `rotate(${st.h} 90 268)` }, hw);
    E('circle', { cx: 90, cy: 268, r: 24, class: 'st-handle' }, hg); E('line', { x1: 66, y1: 268, x2: 114, y2: 268, class: 'st-spoke' }, hg); E('line', { x1: 90, y1: 268, x2: 90, y2: 244, class: 'st-spoke' }, hg);
    E('circle', { cx: 90, cy: 268, r: 30, class: 'st-hit' }, hw);
    // ラベル
    E('text', { x: 140, y: 272, class: 'toy-t', style: 'text-anchor:start' }, svg).textContent = `ハンドル ${st.h === 0 ? 'まっすぐ' : (st.h < 0 ? '左' : '右') + Math.abs(st.h) + '°'}`;
    E('text', { x: 122, y: 218, class: 'toy-t s', style: 'text-anchor:start' }, svg).textContent = 'ギヤ・ボックス';
    E('text', { x: 300, y: 186, class: 'toy-t s' }, svg).textContent = 'タイ・ロッド';
    E('text', { x: 300, y: 54, class: 'toy-t s' }, svg).textContent = 'タイヤ';
    E('text', { x: 180, y: 300 - 8, class: 'toy-t s' }, svg).textContent = '';
    looseBtn.textContent = st.loose ? 'がたを直す' : 'ロッドの連結部に「がた」を作る';
    looseBtn.classList.toggle('on', st.loose);
    info.innerHTML = '';
    const p = document.createElement('p');
    const wdeg = Math.round(Math.abs(wa));
    if (st.tap) { p.textContent = SPARTS[st.tap][0]; const q = document.createElement('p'); q.className = 'small'; q.textContent = SPARTS[st.tap][1]; info.append(p, q); }
    else {
      if (!play) p.textContent = st.h === 0 ? 'ボタンでハンドルを回そう。部品をタップすると名前と役目が出ます。' : `ハンドルを${st.h < 0 ? '左' : '右'}へ回すと、タイヤも${st.h < 0 ? '左' : '右'}を向きます（タイヤの向き ${wdeg}°）。ハンドル→ギヤ・ボックス→ロッド・アーム類→ナックル、と力が伝わります。`;
      else if (!st.loose) p.textContent = st.fixed ? 'がたを直すと、ハンドルを回したぶんだけ、すぐにタイヤが向きます。' : 'まず、がたのない状態でハンドルを回してみよう。次に「がた」を作って、同じように回してみよう。';
      else p.textContent = st.h !== 0 && wdeg === 0 ? `ハンドルを${Math.abs(st.h)}°回したのに、タイヤはまだ動きません。がたのぶんだけ「遊び」が大きくなっています。` : st.h === 0 ? 'がたができました。ハンドルを少しずつ回してみよう。' : `回し続けると、やっとタイヤが向きます（タイヤの向き ${wdeg}°）。がたのぶん、反応がおくれます。`;
      info.append(p);
    }
    if (opt.onChange) opt.onChange({ ...st });
  }
  svg.addEventListener('click', e => { const g = nearPart(svg, e); st.tap = g ? (st.tap === g.dataset.id ? '' : g.dataset.id) : ''; draw(); });
  draw();
  return { get state() { return { ...st }; } };
}

// 板ばねの車軸を横から見た絵。段差をこえたときの揺れと、部品の名前
export const BPARTS = {
  leaf: ['リーフ・スプリング（板ばね）', '何枚もの板を重ねたばね。路面からの衝撃をやわらげます。点検では、折損や亀裂がないかを目で見ます。折れると、走行安定性が損なわれるおそれがあります。'],
  ubolt: ['Uボルト', '車軸とリーフ・スプリングを固定するU字のボルト。点検では、緩みや損傷をスパナで見ます。Uボルトが緩むと、リーフ・スプリングのセンターボルトが折れ、走行安定性を損なうおそれがあります（国の不具合の届出の例）。'],
  shock: ['ショック・アブソーバ', 'ばねの揺れを早く止める部品。点検では、油漏れや損傷、取付部の損傷を見ます。'],
  bracket: ['スプリング・ブラケット', 'リーフ・スプリングの端をフレームに取り付ける金具。点検では、取付部の緩みや損傷を点検ハンマなどで見ます。'],
  shackle: ['シャックル', 'リーフ・スプリングの後ろの端をつなぐ部品（ピンで連結）。点検では、連結部のがたを点検ハンマや手で揺すって見ます。'],
};
export function springToy(host, opt = {}) {
  const st = { good: true, bumpGood: false, bumpBad: false, tap: '', moving: false, swings: 0 };
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 260', role: 'img', 'aria-label': '板ばねの車軸を横から見た絵' });
  const btns = document.createElement('div'); btns.className = 'toy-btns';
  const info = document.createElement('div'); info.className = 'toy-info';
  wrap.append(svg, btns, info); host.append(wrap);
  let y = 0, t0 = 0, raf = 0;
  const bumpB = btn('段差をこえる', () => bump());
  const shockB = btn('', () => { if (st.moving) return; st.good = !st.good; st.tap = ''; draw(); });
  btns.append(bumpB, shockB);
  function bump() {
    if (st.moving) return; st.moving = true; st.tap = ''; t0 = performance.now(); if (st.good) st.bumpGood = true; else st.bumpBad = true;
    const z = st.good ? 0.35 : 0.04, w = 2 * Math.PI * 1.2, dur = st.good ? 1600 : 4000; let last = 1, cross = 0;
    const step = (now) => {
      if (!svg.isConnected) return;
      const t = (now - t0) / 1000; y = 28 * Math.exp(-z * w * t) * Math.cos(w * Math.sqrt(1 - z * z) * t);
      if (Math.sign(y) !== Math.sign(last) && Math.abs(y) > 2) cross++; last = y;
      if (now - t0 < dur) { draw(); raf = requestAnimationFrame(step); } else { y = 0; st.moving = false; st.swings = Math.round(cross / 2); draw(); }
    };
    raf = requestAnimationFrame(step); draw();
  }
  function part(id, g) { g.setAttribute('class', 'st-part' + (st.tap === id ? ' on' : '')); g.dataset.id = id; return g; }
  function draw() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 260, rx: 14, class: 'toy-bg' }, svg);
    E('text', { x: 180, y: 24, class: 'toy-t s' }, svg).textContent = '横から見た後ろの車軸（車の前は左）';
    const fy = 70 + y; // フレームの高さ（揺れる）
    E('line', { x1: 0, y1: 214, x2: 360, y2: 214, class: 'sp-road' }, svg);
    // フレーム
    E('rect', { x: 20, y: fy - 14, width: 320, height: 22, rx: 4, class: 'st-frame' }, svg);
    E('text', { x: 180, y: fy + 2, class: 'toy-t w' }, svg).textContent = 'フレーム（荷台を支える）';
    // ブラケットとシャックル
    const bk = part('bracket', E('g', {}, svg)); E('rect', { x: 52, y: fy + 8, width: 20, height: 30, class: 'sp-metal' }, bk); E('rect', { x: 40, y: fy, width: 44, height: 50, class: 'st-hit-r' }, bk);
    const sh = part('shackle', E('g', {}, svg)); E('rect', { x: 290, y: fy + 8, width: 14, height: 38, rx: 3, class: 'sp-metal' }, sh); E('rect', { x: 278, y: fy, width: 40, height: 56, class: 'st-hit-r' }, sh);
    // 板ばね（3枚）。車軸の上で、両端はフレームの動きについていく
    const ax = 180, ay = 176, ly = fy + 40;
    const lf = part('leaf', E('g', {}, svg));
    [0, 7, 14].forEach((d, i) => { const w = [120, 92, 62][i]; E('path', { d: `M${ax - w} ${ly + d * 0.3} Q${ax} ${ay - 28 + d} ${ax + w} ${ly + d * 0.3}`, class: 'sp-leaf' }, lf); });
    E('path', { d: `M${ax - 125} ${ly - 8} L${ax + 125} ${ly - 8} L${ax + 125} ${ay - 2} L${ax - 125} ${ay - 2}Z`, class: 'st-hit-r' }, lf);
    // 車軸とタイヤ
    E('circle', { cx: ax, cy: ay, r: 38, class: 'st-tire' }, svg); E('circle', { cx: ax, cy: ay, r: 14, class: 'sp-hub' }, svg);
    // Uボルト
    const ub = part('ubolt', E('g', {}, svg)); E('path', { d: `M${ax - 22} ${ay - 34} L${ax - 22} ${ay - 2} M${ax + 22} ${ay - 34} L${ax + 22} ${ay - 2} M${ax - 26} ${ay - 34} L${ax + 26} ${ay - 34}`, class: 'sp-ubolt' }, ub); E('rect', { x: ax - 34, y: ay - 46, width: 68, height: 50, class: 'st-hit-r' }, ub);
    // ショック・アブソーバ（車軸とフレームのあいだ、斜め）
    const sk = part('shock', E('g', {}, svg));
    E('line', { x1: ax + 40, y1: ay - 6, x2: ax + 78, y2: fy + 8, class: 'sp-shock' + (st.good ? '' : ' bad') }, sk);
    if (!st.good) E('circle', { cx: ax + 52, cy: ay - 24, r: 5, class: 'sp-oil' }, sk);
    E('line', { x1: ax + 40, y1: ay - 6, x2: ax + 78, y2: fy + 8, class: 'st-hit-l' }, sk);
    E('text', { x: ax + 96, y: (ay + fy) / 2 + 6, class: 'toy-t s', style: 'text-anchor:start' }, svg).textContent = 'ショック';
    if (!st.good) E('text', { x: ax + 96, y: (ay + fy) / 2 + 24, class: 'toy-t f', style: 'text-anchor:start;font-size:13px' }, svg).textContent = '（油漏れ）';
    E('text', { x: 62, y: 244, class: 'toy-t s' }, svg).textContent = 'ブラケット';
    E('text', { x: 297, y: 244, class: 'toy-t s' }, svg).textContent = 'シャックル';
    E('text', { x: 180, y: 244, class: 'toy-t s' }, svg).textContent = '板ばね・Uボルト';
    shockB.textContent = st.good ? 'ショックを「油漏れ」にする' : 'ショックを「よい」にもどす';
    shockB.classList.toggle('on', !st.good); bumpB.disabled = st.moving; shockB.disabled = st.moving;
    info.innerHTML = '';
    const p = document.createElement('p');
    if (st.tap) { p.textContent = BPARTS[st.tap][0]; const q = document.createElement('p'); q.className = 'small'; q.textContent = BPARTS[st.tap][1]; info.append(p, q); }
    else {
      p.textContent = st.moving ? 'ゆれています…' : !st.bumpGood && !st.bumpBad ? '「段差をこえる」を押して、ばねの揺れを見よう。部品をタップすると名前と点検のしかたが出ます。'
        : st.good ? (st.bumpBad ? 'ショック・アブソーバがよいと、揺れはすぐに止まります。' : 'ばねが衝撃をやわらげ、ショック・アブソーバが揺れを早く止めます。次は「油漏れ」でためそう。')
        : (st.bumpBad ? 'ショック・アブソーバが効かないと、揺れがなかなか止まりません。' : 'ショックを「油漏れ」にしました。段差をこえてみよう。');
      info.append(p);
    }
    if (opt.onChange) opt.onChange({ bumpGood: st.bumpGood, bumpBad: st.bumpBad, tap: st.tap, tapped: (st.tapped = st.tapped || new Set()).add(st.tap) && [...st.tapped] });
  }
  svg.addEventListener('click', e => { if (st.moving) return; const g = nearPart(svg, e); st.tap = g ? (st.tap === g.dataset.id ? '' : g.dataset.id) : ''; draw(); });
  draw();
  return { get state() { return { ...st }; } };
}
