// 第15章 電子制御装置と診断：見てさわる（自作の絵。記録の内容と角度の数値は、仕組みを見るための例）
import { E } from './mech.js?v=2026.12.11-120';

const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; };
const btn = (text, on, cls = '') => { const b = el('button', 'btn toy-b ' + cls, text); b.onclick = on; return b; };

// 見た目では分からない故障を、スキャンツールで読む
const CASES = [
  { sys: 'ブレーキの制御（ABS など）', where: 'ブレーキ' },
  { sys: '衝突被害軽減ブレーキのカメラ', where: 'カメラ' },
  { sys: 'エンジンの制御（ECU）', where: 'エンジン' },
];
export function scanToy(host, opt = {}) {
  const st = { c: CASES[Math.random() * CASES.length | 0], looked: false, plugged: false, read: false, guess: '' };
  const wrap = el('div', 'toy'), info = el('div', 'toy-info'), acts = el('div', 'toy-btns'), acts2 = el('div', 'toy-btns');
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 210', role: 'img', 'aria-label': 'トラックの運転席とスキャンツール' });
  wrap.append(svg, acts, acts2, info); host.append(wrap);
  function draw() {
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 210, rx: 14, class: 'toy-bg' }, svg);
    // メーター（警告灯）
    E('rect', { x: 16, y: 16, width: 150, height: 80, rx: 10, class: 'ec-panel' }, svg);
    E('circle', { cx: 60, cy: 56, r: 26, class: 'ec-meter' }, svg); E('line', { x1: 60, y1: 56, x2: 74, y2: 42, class: 'ec-needle' }, svg);
    E('rect', { x: 104, y: 40, width: 46, height: 30, rx: 6, class: 'ec-lamp on' }, svg);
    E('text', { x: 127, y: 61, class: 'toy-t n', style: 'fill:#fff' }, svg).textContent = '！';
    E('text', { x: 91, y: 114, class: 'toy-t s' }, svg).textContent = '警告灯が点いている';
    // 外から見た部品（見た目は正常）
    const parts = [['エンジン', 196, 30], ['ブレーキ', 274, 30], ['カメラ', 196, 80]];
    parts.forEach(([n, x, y]) => { E('rect', { x, y, width: 70, height: 38, rx: 8, class: 'ec-part' + (st.read && st.c.where === n ? ' bad' : '') }, svg); E('text', { x: x + 35, y: y + 24, class: 'toy-t n' }, svg).textContent = n; });
    E('text', { x: 270, y: 138, class: 'toy-t s' }, svg).textContent = st.looked ? '見た目はどれも正常' : '';
    // 差し込み口とスキャンツール
    E('rect', { x: 30, y: 150, width: 34, height: 18, rx: 3, class: 'ec-port' }, svg);
    E('text', { x: 47, y: 186, class: 'toy-t s' }, svg).textContent = '差し込み口';
    if (st.plugged) {
      E('path', { d: 'M64 159 Q110 159 120 170', class: 'ec-cable' }, svg);
      E('rect', { x: 120, y: 142, width: 110, height: 60, rx: 8, class: 'ec-tool' }, svg);
      E('rect', { x: 128, y: 150, width: 94, height: 44, rx: 4, class: 'ec-screen' }, svg);
      E('text', { x: 175, y: 168, class: 'toy-t n', style: 'font-size:11px' }, svg).textContent = st.read ? '故障の記録あり' : 'つないだ';
      if (st.read) E('text', { x: 175, y: 186, class: 'toy-t n', style: 'font-size:11px' }, svg).textContent = '（例）' + st.c.where;
    }
    acts.innerHTML = ''; acts2.innerHTML = '';
    if (!st.looked) acts.append(btn('外から目で見る', () => { st.looked = true; draw(); }));
    else if (!st.plugged) acts.append(btn('スキャンツールをつなぐ', () => { st.plugged = true; draw(); }));
    else if (!st.read) acts.append(btn('故障の記録を読む', () => { st.read = true; draw(); }));
    info.innerHTML = '';
    const p = el('p');
    if (!st.looked) p.textContent = '警告灯が点きました。まず、外から部品を見てみよう。';
    else if (!st.plugged) p.textContent = '外から見ても、どこが悪いか分かりません。電子制御装置の故障は、外観や測定器では見つけにくいのです。';
    else if (!st.read) p.textContent = 'スキャンツールを差し込み口（データリンクコネクタ）につなぎました。記録を読もう。';
    else p.textContent = `「${st.c.sys}」に故障の記録がありました（内容は例）。この先は、メーカーの整備要領書に従って点検・修理します。`;
    info.append(p);
    if (opt.onChange) opt.onChange({ read: st.read });
  }
  draw();
  return { get state() { return { read: st.read }; } };
}

// カメラの向きのずれ（エーミング）：少しの角度のずれが、遠くでは大きなずれになる（数値は例）
export function aimToy(host, opt = {}) {
  const st = { err: [-3, -2, 2, 3][Math.random() * 4 | 0], adj: 0, ok: false, moved: false };
  const wrap = el('div', 'toy'), info = el('div', 'toy-info'), acts = el('div', 'toy-btns');
  const svg = E('svg', { class: 'toy-svg', viewBox: '0 0 360 220', role: 'img', 'aria-label': '上から見た車とカメラの向き' });
  wrap.append(svg, acts, info); host.append(wrap);
  acts.append(btn('◀ 左へ 1°', () => { st.adj -= 1; st.moved = true; draw(); }), btn('右へ 1° ▶', () => { st.adj += 1; st.moved = true; draw(); }));
  function draw() {
    const a = st.err + st.adj; st.ok = st.moved && a === 0;
    svg.innerHTML = ''; E('rect', { x: 0, y: 0, width: 360, height: 220, rx: 14, class: 'toy-bg' }, svg);
    // 車（下）とカメラ
    E('rect', { x: 200, y: 176, width: 40, height: 36, rx: 6, class: 'ec-car' }, svg);
    E('circle', { cx: 220, cy: 180, r: 5, class: 'ec-cam' }, svg);
    // ターゲット（まっすぐ前）
    E('circle', { cx: 220, cy: 30, r: 14, class: 'ec-target' }, svg); E('circle', { cx: 220, cy: 30, r: 6, class: 'ec-target2' }, svg);
    E('text', { x: 220, y: 60, class: 'toy-t s' }, svg).textContent = 'まっすぐ前';
    // カメラの向き（角度を大きく見せるため、絵では5倍にしている）
    const r = (a * 5) * Math.PI / 180, L = 150;
    const x2 = 220 + L * Math.sin(r), y2 = 180 - L * Math.cos(r);
    E('line', { x1: 220, y1: 180, x2, y2, class: 'ec-beam' + (a === 0 ? ' ok' : '') }, svg);
    E('circle', { cx: x2, cy: y2, r: 5, class: 'ec-beam-dot' + (a === 0 ? ' ok' : '') }, svg);
    const off = Math.round(Math.tan(Math.abs(a) * Math.PI / 180) * 50 * 10) / 10; // 50m 先でのずれ
    E('text', { x: 14, y: 22, class: 'toy-t', style: 'text-anchor:start' }, svg).textContent = `向きのずれ：${a === 0 ? 'なし' : (a < 0 ? '左' : '右') + Math.abs(a) + '°'}`;
    E('text', { x: 14, y: 42, class: 'toy-t s', style: 'text-anchor:start' }, svg).textContent = a === 0 ? '' : `50m 先では`;
    E('text', { x: 14, y: 60, class: 'toy-t s', style: 'text-anchor:start' }, svg).textContent = a === 0 ? '' : `約${off}m ずれる`;
    E('text', { x: 14, y: 212, class: 'toy-t s', style: 'text-anchor:start' }, svg).textContent = '絵の角度は大きく描いています';
    info.innerHTML = '';
    const p = el('p');
    p.textContent = st.ok ? 'まっすぐ前を向きました。本当のエーミングは、整備要領書に従い、ターゲットやスキャンツールを使って行います。'
      : `カメラの付いた窓ガラスを付けかえたら、カメラの向きが ${Math.abs(st.err)}° ずれました（例）。ボタンで、まっすぐ前に合わせよう。`;
    info.append(p);
    acts.style.display = st.ok ? 'none' : '';
    if (opt.onChange) opt.onChange({ ok: st.ok });
  }
  draw();
  return { get state() { return { ok: st.ok }; } };
}
