// 第10章：トラック1台。自作の大型トラック（キャブの下にエンジンがある形）の横からの絵で、装置の場所と役目を見る。
// 場所は一般的な例。メーカー・車によってちがう（左右・前後・数も）。
import { E, svgPoint } from './mech.js?v=2026.12.11-130';
import { LAMPS } from './lamps.js?v=2026.12.11-130';

// x,y,w,h：絵の中の場所（例）。ch：くわしく学ぶ章。lamp：関係する警告灯（図鑑のid）
export const TPARTS = [
  { id: 'engine', name: 'エンジン', x: 66, y: 124, w: 58, h: 52, ch: 2, role: 'ピストンの上下を、クランク軸の回転に変えて力を出す。この絵（運転席が前にある形）では、キャブ（運転席）の下。', lamp: 'engine' },
  { id: 'rad', name: 'ラジエータ', x: 16, y: 124, w: 20, h: 62, ch: 4, role: '冷却水を風で冷ます。この絵では、いちばん前。', lamp: 'water' },
  { id: 'turbo', name: 'ターボ', x: 128, y: 124, w: 24, h: 24, ch: 5, role: '排気ガスの力で、空気を押しこむ。' },
  { id: 'trans', name: '変速機', x: 100, y: 182, w: 52, h: 26, ch: 7, role: '歯車で回転とトルクを変える。エンジンのすぐ後ろ。' },
  { id: 'prop', name: 'プロペラシャフト', x: 156, y: 212, w: 128, h: 12, ch: 7, role: '変速機から後ろのデフへ力を送る長い軸。' },
  { id: 'diff', name: 'デフ', x: 288, y: 206, w: 32, h: 28, ch: 7, role: 'カーブで左右の後輪の回転に差を作る。後ろから車の下をのぞくと見える。' },
  { id: 'ftank', name: '燃料タンク', x: 160, y: 152, w: 60, h: 40, ch: 3, role: '軽油をためる。この絵では、フレームの横。', lamp: 'fuel' },
  { id: 'ffilter', name: '燃料フィルタ', x: 128, y: 152, w: 24, h: 26, ch: 3, role: '燃料のゴミをこし、水を分けてためる。', lamp: 'fwater' },
  { id: 'batt', name: 'バッテリー', x: 226, y: 156, w: 40, h: 34, ch: 6, role: '12Vを2個直列で24V。エンジンをかける電気を出す。', lamp: 'charge' },
  { id: 'alt', name: 'オルタネータ', x: 42, y: 124, w: 22, h: 22, ch: 6, role: 'エンジンで回って発電し、バッテリーを充電する。', lamp: 'charge' },
  { id: 'starter', name: 'スタータ', x: 66, y: 182, w: 30, h: 20, ch: 6, role: 'バッテリーの電気でエンジンを回してかける。' },
  { id: 'after', name: '後処理装置（DPF・尿素SCR）', x: 268, y: 124, w: 52, h: 30, ch: 5, role: '排気のすすをためて燃やし（DPF）、NOx を減らす（尿素SCR）。', lamp: 'dpfb' },
  { id: 'urea', name: '尿素水タンク', x: 222, y: 124, w: 40, h: 28, ch: 5, role: '尿素SCRに使う尿素水をためる。メーカー指定の尿素水を入れる。', lamp: 'ulow' },
  { id: 'air', name: 'エア・タンク', x: 160, y: 124, w: 56, h: 22, ch: 8, role: 'エアブレーキの圧縮空気をためる。底に水がたまるので日常点検で抜く。', lamp: 'air' },
  { id: 'steer', name: 'かじ取り装置', x: 98, y: 230, w: 52, h: 16, ch: 12, role: 'ハンドルを回して、前のタイヤの向きを変える。ギヤ・ボックス、ロッド・アーム類、ナックルなど。' },
  { id: 'leaf', name: 'ばね（板ばね）', x: 24, y: 212, w: 72, h: 18, ch: 12, role: '板ばね（リーフ・スプリング）で、路面からの衝撃をやわらげる。Uボルトで車軸に固定する。この絵は前の車軸の上の例。後ろの車軸にもある。' },
  { id: 'tire', name: 'タイヤとホイール', x: 300, y: 262, w: 54, h: 54, ch: 9, role: 'ナットのゆるみ、さび汁、空気圧などを日常点検で見る。車輪脱落は左後輪に多い。' }
];

export function truckToy(host, opt = {}) {
  const st = { seen: new Set(), sel: null, ask: null, right: 0, miss: '' };
  const mode = opt.mode || 'explore';
  const wrap = document.createElement('div'); wrap.className = 'toy';
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 300', role: 'img', 'aria-label': '大型トラックの装置の場所（例）' });
  const info = document.createElement('div'); info.className = 'toy-info';
  const ctr = document.createElement('div'); ctr.className = 'toy-ctr';
  wrap.append(svg, info, ctr); host.append(wrap);
  const nextAsk = () => { const rest = TPARTS.filter(p => p.ch <= 10 && p.id !== (st.ask && st.ask.id)); /* 場所当ては、第10章までに学んだ装置だけ */ st.ask = rest[Math.random() * rest.length | 0]; };
  if (mode === 'find') nextAsk();
  function draw() {
    svg.innerHTML = '';
    E('rect', { x: 0, y: 0, width: 360, height: 300, rx: 14, class: 'toy-bg' }, svg);
    E('line', { x1: 0, y1: 292, x2: 360, y2: 292, class: 'tk-ground' }, svg);
    // 車体（キャブ・荷台・フレーム・タイヤ）
    E('path', { d: 'M10 28 L96 28 L106 42 L106 118 L10 118 Z', class: 'tk-cab' }, svg);
    E('rect', { x: 20, y: 40, width: 66, height: 32, rx: 4, class: 'tk-win' }, svg);
    E('rect', { x: 112, y: 28, width: 240, height: 88, rx: 4, class: 'tk-body' }, svg);
    E('rect', { x: 10, y: 198, width: 344, height: 8, class: 'tk-frame' }, svg);
    [[60, 262], [300, 262], [350, 262]].forEach(([x, y], i) => { if (i < 2) { E('circle', { cx: x, cy: y, r: 26, class: 'v-tire' }, svg); E('circle', { cx: x, cy: y, r: 10, class: 'w-hub' }, svg); } });
    // 装置
    TPARTS.forEach(p => {
      if (p.id === 'tire') return;
      const on = st.sel === p.id || (mode === 'find' && st.found === p.id);
      const g = E('g', { class: 'tk-part' + (on ? ' on' : '') + (st.seen.has(p.id) ? ' seen' : ''), 'data-id': p.id }, svg);
      E('rect', { x: p.x - 4, y: p.y - 4, width: p.w + 8, height: p.h + 8, rx: 6, class: 'tk-hit' }, g);
      E('rect', { x: p.x, y: p.y, width: p.w, height: p.h, rx: 4, class: 'tk-box ' + p.id }, g);
    });
    const tg = E('g', { class: 'tk-part' + (st.sel === 'tire' ? ' on' : ''), 'data-id': 'tire' }, svg);
    E('circle', { cx: 300, cy: 262, r: 30, class: 'tk-hit' }, tg); E('circle', { cx: 300, cy: 262, r: 28, class: 'tk-ring' }, tg);
    if (st.sel) { const p = TPARTS.find(q => q.id === st.sel); E('text', { x: 228, y: 76, class: 'toy-t big' }, svg).textContent = p.name; }
    info.innerHTML = '';
    const p = document.createElement('p');
    if (mode === 'find') p.textContent = `「${st.ask.name}」はどこ？ タップしよう。（${st.right}問正解）${st.miss ? '　' + st.miss : ''}`;
    else if (st.sel) { const q = TPARTS.find(x => x.id === st.sel); p.textContent = `${q.name}：${q.role}（第${q.ch}章）`; }
    else p.textContent = '装置（色のついた四角や後輪）をタップすると、名前と役目が出ます。';
    info.append(p);
    if (mode === 'explore' && st.sel) {
      const q = TPARTS.find(x => x.id === st.sel);
      if (opt.goChapter) { const b = document.createElement('button'); b.className = 'btn toy-b'; b.textContent = `第${q.ch}章を見る`; b.onclick = () => opt.goChapter(q.ch); info.append(b); }
      if (q.lamp && opt.goLamp) { const b = document.createElement('button'); b.className = 'btn toy-b'; b.textContent = '警告灯：' + ((LAMPS.find(l => l.id === q.lamp) || {}).name || '図鑑で見る'); b.onclick = () => opt.goLamp(q.lamp); info.append(b); }
    }
    if (opt.onChange) opt.onChange({ seen: st.seen.size, right: st.right });
  }
  svg.addEventListener('click', e => {
    // 部品が小さくならんでいるので、押した所にいちばん近い部品をえらぶ（四角からの距離が 14 以内。タイヤは円）
    const pt = svgPoint(svg, e); if (!pt) return;
    let id = null, bd = 14;
    for (const q of TPARTS) {
      const d = q.id === 'tire' ? Math.max(0, Math.hypot(pt.x - 300, pt.y - 262) - 30)
        : Math.hypot(Math.max(q.x - pt.x, 0, pt.x - (q.x + q.w)), Math.max(q.y - pt.y, 0, pt.y - (q.y + q.h)));
      if (d < bd || (d === 0 && bd === 0 && id === null)) { bd = d; id = q.id; }
    }
    if (!id) return;
    if (mode === 'find') { if (id === st.ask.id) { st.right++; st.miss = ''; st.sel = id; nextAsk(); } else { st.miss = `それは「${TPARTS.find(q => q.id === id).name}」。`; st.sel = id; } }
    else { st.sel = id; st.seen.add(id); }
    draw();
  });
  const note = document.createElement('p'); note.className = 'small'; note.textContent = '絵は一例です。装置の場所・数・左右は、メーカーや車によってちがいます。';
  ctr.append(note);
  draw();
  return { get state() { return { ...st }; } };
}
