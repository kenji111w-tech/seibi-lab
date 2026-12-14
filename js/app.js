// 画面の流れ：タイトル → 章の地図 → 見てさわる / 練習 / 確認テスト、ことば
import { CHAPTERS, WORDS, WORD_GROUPS } from './content.js?v=2026.12.11-137';
import { LESSON1, GENS1, PRACTICE1, TEST1 } from './ch1.js?v=2026.12.11-137';
import { LESSON2, GENS2, PRACTICE2, TEST2 } from './ch2.js?v=2026.12.11-137';
import { engineToy } from './engine.js?v=2026.12.11-137';
import { LESSON3, GENS3, PRACTICE3, TEST3 } from './ch3.js?v=2026.12.11-137';
import { fuelToy } from './fuel.js?v=2026.12.11-137';
import { LESSON4, GENS4, PRACTICE4, TEST4 } from './ch4.js?v=2026.12.11-137';
import { coolToy, oilToy } from './cool.js?v=2026.12.11-137';
import { LESSON5, GENS5, PRACTICE5, TEST5 } from './ch5.js?v=2026.12.11-137';
import { turboToy, dpfToy, ureaToy } from './exhaust.js?v=2026.12.11-137';
import { LESSON6, GENS6, PRACTICE6, TEST6 } from './ch6.js?v=2026.12.11-137';
import { battToy, chargeToy } from './elec.js?v=2026.12.11-137';
import { LESSON7, GENS7, PRACTICE7, TEST7 } from './ch7.js?v=2026.12.11-137';
import { driveToy, diffToy } from './drive.js?v=2026.12.11-137';
import { LESSON8, GENS8, PRACTICE8, TEST8 } from './ch8.js?v=2026.12.11-137';
import { airToy, slopeToy } from './brake.js?v=2026.12.11-137';
import { LESSON9, GENS9, PRACTICE9, TEST9 } from './ch9.js?v=2026.12.11-137';
import { nutJobToy, markToy } from './wheel.js?v=2026.12.11-137';
import { LAMPS, lampSvg, lampQuiz } from './lamps.js?v=2026.12.11-137';
import { LESSON10, GENS10, PRACTICE10, TEST10 } from './ch10.js?v=2026.12.11-137';
import { truckToy } from './truck.js?v=2026.12.11-137';
import { LESSON11, GENS11, PRACTICE11, TEST11, SYMPTOMS, CHECKS, checkToy } from './ch11.js?v=2026.12.11-137';
import { LESSON12, GENS12, PRACTICE12, TEST12 } from './ch12.js?v=2026.12.11-137';
import { steerToy, springToy } from './steer.js?v=2026.12.11-137';
import { LESSON13, GENS13, PRACTICE13, TEST13 } from './ch13.js?v=2026.12.11-137';
import { calToy, bookToy, mgrToy } from './rules.js?v=2026.12.11-137';
import { LESSON14, GENS14, PRACTICE14, TEST14 } from './ch14.js?v=2026.12.11-137';
import { toolToy, gapToy } from './tools14.js?v=2026.12.11-137';
import { LESSON15, GENS15, PRACTICE15, TEST15 } from './ch15.js?v=2026.12.11-137';
import { scanToy, aimToy } from './ecu.js?v=2026.12.11-137';
import { LESSON16, GENS16, PRACTICE16, TEST16 } from './ch16.js?v=2026.12.11-137';
import { lightToy, battLevelToy } from './lights16.js?v=2026.12.11-137';
import { LESSON17, GENS17, PRACTICE17, TEST17 } from './ch17.js?v=2026.12.11-137';
import { washToy, levelToy } from './cabin17.js?v=2026.12.11-137';
import { CHECKED, KINDS, EXAMS, PATH, SOURCES, MOCK_PLAN, MOCK_N, MOCK_PASS, NIKYU, NIKYU_N, NIKYU_PASS, NIKYU_EACH } from './road.js?v=2026.12.11-137';
import { gearToy, leverToy, wrenchToy, E, layoutGears, gearPath, gearAngles, gearR, MOD } from './mech.js?v=2026.12.11-137';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const KEY = 'seibi-lab-v1';
const APP_VERSION = '2026.12.11-137';
const LESSONS = { 1: LESSON1, 2: LESSON2, 3: LESSON3, 4: LESSON4, 5: LESSON5, 6: LESSON6, 7: LESSON7, 8: LESSON8, 9: LESSON9, 10: LESSON10, 11: LESSON11, 12: LESSON12, 13: LESSON13, 14: LESSON14, 15: LESSON15, 16: LESSON16, 17: LESSON17 };
const GENS = { 1: GENS1, 2: GENS2, 3: GENS3, 4: GENS4, 5: GENS5, 6: GENS6, 7: GENS7, 8: GENS8, 9: GENS9, 10: GENS10, 11: GENS11, 12: GENS12, 13: GENS13, 14: GENS14, 15: GENS15, 16: GENS16, 17: GENS17 }, PRACTICE = { 1: PRACTICE1, 2: PRACTICE2, 3: PRACTICE3, 4: PRACTICE4, 5: PRACTICE5, 6: PRACTICE6, 7: PRACTICE7, 8: PRACTICE8, 9: PRACTICE9, 10: PRACTICE10, 11: PRACTICE11, 12: PRACTICE12, 13: PRACTICE13, 14: PRACTICE14, 15: PRACTICE15, 16: PRACTICE16, 17: PRACTICE17 }, TEST = { 1: TEST1, 2: TEST2, 3: TEST3, 4: TEST4, 5: TEST5, 6: TEST6, 7: TEST7, 8: TEST8, 9: TEST9, 10: TEST10, 11: TEST11, 12: TEST12, 13: TEST13, 14: TEST14, 15: TEST15, 16: TEST16, 17: TEST17 };
const PASS = 4; // 確認テスト：5問中4問で合格

// ---------- 保存（こわれた保存データでも動くように、読むときに直す） ----------
function obj(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; }
function load() {
  let s; try { s = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { s = {}; }
  s = obj(s); s.chap = obj(s.chap); s.big = s.big === true;
  for (const k in s.chap) { const c = s.chap[k] = obj(s.chap[k]); c.lesson = c.lesson === true; c.passed = c.passed === true; c.solved = Math.max(0, Math.floor(Number(c.solved)) || 0); c.best = Math.max(0, Math.floor(Number(c.best)) || 0); }
  s.rev = obj(s.rev); // 苦手の復習：'章:問題の種類' → { a: 最近5回の結果（1正解 0まちがい、左が新しい）, t: 表示名 }
  for (const k of Object.keys(s.rev)) { const v = obj(s.rev[k]); if (!/^\d+:[A-Za-z0-9_]+$/.test(k) || !Array.isArray(v.a)) { delete s.rev[k]; continue; } v.a = v.a.filter(x => x === 0 || x === 1).slice(0, 5); v.t = typeof v.t === 'string' ? v.t.slice(0, 40) : ''; s.rev[k] = v; }
  s.mock = obj(s.mock); s.mock.best = Math.min(MOCK_N, Math.max(0, Math.floor(Number(s.mock.best)) || 0)); s.mock.tries = Math.max(0, Math.floor(Number(s.mock.tries)) || 0);
  s.nikyu = obj(s.nikyu); s.nikyu.best = Math.min(NIKYU_N, Math.max(0, Math.floor(Number(s.nikyu.best)) || 0)); s.nikyu.tries = Math.max(0, Math.floor(Number(s.nikyu.tries)) || 0); s.nikyu.passed = s.nikyu.passed === true;
  return s;
}
let save = load();
function store() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { } }
const cs = (n) => save.chap[n] = Object.assign({ lesson: false, solved: 0, passed: false, best: 0 }, save.chap[n]);
const ready = (n) => !!(CHAPTERS[n - 1] && CHAPTERS[n - 1].ready);
const isOpen = (n) => ready(n) && (n === 1 || cs(n - 1).passed);
function applySize() { document.documentElement.classList.toggle('big', !!save.big); }
applySize();

// ---------- 部品 ----------
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs) { if (k === 'on') Object.entries(attrs.on).forEach(([ev, f]) => e.addEventListener(ev, f)); else if (k === 'cls') e.className = attrs[k]; else if (attrs[k] != null) e.setAttribute(k, attrs[k]); }
  kids.flat(Infinity).filter(c => c != null && c !== false).forEach(c => e.append(c instanceof Node ? c : document.createTextNode(c)));
  return e;
}
// 【ことば】をタップできる点線のことばにする
function rich(text) {
  const frag = document.createDocumentFragment();
  text.split('\n').forEach((line, i) => {
    if (i) frag.append(h('br'));
    line.split(/(【[^】]+】)/).forEach(part => {
      const m = part.match(/^【(.+)】$/);
      if (!m) { frag.append(part); return; }
      const w = WORDS.find(x => x[0] === m[1]) || WORDS.find(x => x[0].startsWith(m[1])) || WORDS.find(x => x[0].includes(m[1])); // 同じ名前を先に（「コモンレール」と「コモンレール式」を取りちがえない）
      frag.append(w ? h('button', { cls: 'term-link', on: { click: () => wordPop(w) } }, m[1]) : h('b', {}, m[1]));
    });
  });
  return frag;
}
// 「〜しよう」など、やることの文を色つきの太字にする
function todoRich(t) {
  const frag = document.createDocumentFragment();
  (t.match(/(?:[^。（]|（[^）]*）)*(?:。|$)/g) || []).filter(x => x).forEach(sen => {
    const core = sen.replace(/。$/, '').replace(/（[^）]*）$/, '');
    frag.append(/(よう|ろう|そう|こう|おう|かな)$/.test(core) ? h('span', { cls: 'todo-in' }, rich(sen)) : rich(sen));
  });
  return frag;
}
function overlay(content, closeLabel) {
  const ov = h('div', { cls: 'overlay', on: { click: (e) => { if (e.target === ov) ov.remove(); } } }, h('div', { cls: 'pop', role: 'dialog' }, content, h('button', { cls: 'btn', on: { click: () => ov.remove() } }, closeLabel || '閉じる')));
  document.body.append(ov); ov.querySelector('.pop > .btn:last-child').focus();
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('.overlay').forEach(o => o.remove()); });
function wordPop(w) { overlay([h('h3', {}, w[0]), h('p', {}, w[1])]); }
function screen(title, back, ...kids) {
  onTitle(false);
  document.querySelectorAll('.overlay').forEach(o => o.remove());
  app.innerHTML = '';
  app.append(h('header', { cls: 'top' }, back ? h('button', { cls: 'back', 'aria-label': 'もどる', on: { click: back } }, '‹ もどる') : h('span'), h('h1', {}, title), h('span')),
    h('main', {}, ...kids));
  window.scrollTo(0, 0);
}

// ---------- タイトル ----------
// キュッポ工房の帯（kyuppo-brand.js が #other-games-slot に入れる）は最初の画面だけに出す。ほかの画面では帯をかくし、右下の刻印も消す（data-kyuppo-play）
function onTitle(on) { document.body.classList.toggle('on-title', on); if (on) app.removeAttribute('data-kyuppo-play'); else app.setAttribute('data-kyuppo-play', ''); }
function title() {
  onTitle(true);
  app.innerHTML = '';
  const started = Object.keys(save.chap).length > 0;
  app.append(h('div', { cls: 'title' },
    logo(),
    h('h1', {}, '整備の学校'),
    h('p', { cls: 'lead' }, '小さな仕組みから、大型トラック1台、点検と整備のきまりまで。指で動かして、しくみと故障さがしを身につけよう。'),
    h('button', { cls: 'btn primary big', on: { click: map } }, started ? 'つづきから' : 'はじめる'),
    h('button', { cls: 'btn', on: { click: lamps } }, '🚨 警告灯の図鑑'),
    h('button', { cls: 'btn', on: { click: () => search(title) } }, '🔍 症状からさがす'),
    h('button', { cls: 'btn', on: { click: words } }, 'ことば'),
    h('button', { cls: 'btn', on: { click: () => summaries(title) } }, '📚 まとめ読み'),
    h('button', { cls: 'btn', on: { click: () => lastMinute(title) } }, '⏰ 試験直前'),
    h('button', { cls: 'btn', on: { click: () => road(title) } }, '🎓 整備士への道'),
    h('button', { cls: 'btn', on: { click: () => { save.big = !save.big; store(); applySize(); title(); } } }, '文字の大きさ：' + (save.big ? '大きい' : 'ふつう')),
    h('p', { cls: 'note' }, 'これは個人が作った学習用のアプリです。自動車メーカーとは関係ありません。数値の多くは仕組みを学ぶための例です。実際の整備は、車の取扱説明書や整備要領書の決まりと、資格を持つ人の指示に従ってください。'),
    h('p', { cls: 'note' }, `版 ${APP_VERSION}（新しい版にならないときは、ページを読みこみ直してください）`)));
}
function logo() {
  const svg = E('svg', { viewBox: '0 0 120 120', class: 'logo', 'aria-hidden': 'true' });
  E('circle', { cx: 60, cy: 60, r: 56, fill: '#1f3a5f' }, svg);
  const g = E('g', { transform: 'translate(60 60)' }, svg);
  E('path', { d: gearPath(14), fill: '#ffcf3f', transform: 'scale(1.25)' }, g);
  E('circle', { cx: 0, cy: 0, r: 13, fill: '#1f3a5f' }, g);
  return svg;
}

// ---------- 章の地図 ----------
function map() {
  const list = h('div', { cls: 'chapters' }, CHAPTERS.map(C => {
    const n = C.no, c = cs(n), open = isOpen(n);
    const badge = !ready(n) ? h('span', { cls: 'badge lock' }, '準備中') : c.passed ? h('span', { cls: 'badge ok' }, '合格') : open ? h('span', { cls: 'badge' }, c.lesson ? '練習中' : 'はじめよう') : h('span', { cls: 'badge lock' }, '🔒');
    return h('button', { cls: 'chap' + (open ? '' : ready(n) ? ' locked' : ' future'), 'aria-disabled': open ? null : 'true', on: { click: () => open ? chapter(n) : null } },
      h('span', { cls: 'chap-no' }, n), h('span', { cls: 'chap-t' }, h('b', {}, C.title), h('small', {}, C.sub)), badge);
  }));
  const nx = CHAPTERS.find(C => isOpen(C.no) && !cs(C.no).passed);
  const nextCard = nx ? h('button', { cls: 'step next-up', on: { click: () => chapter(nx.no) } }, h('span', { cls: 'next-label' }, '▶ つづき'), h('b', {}, `第${nx.no}章 ${nx.title}`), h('small', {}, cs(nx.no).lesson ? '練習と確認テストへ' : '見てさわるから始めよう'))
    : h('button', { cls: 'step next-up', on: { click: () => road(map) } }, h('b', {}, '🎓 全部の章に合格！'), h('small', {}, '整備士への道の模擬テストで、力だめししよう'));
  screen('章の地図', title, nextCard, h('p', { cls: 'guide' }, '上から順に進みます。確認テストに合格すると、次の章が開きます。図鑑・症状さがし・苦手の復習・整備士への道は、いちばん下にあります。'), list,
    h('button', { cls: 'step', on: { click: lamps } }, h('b', {}, '🚨 警告灯の図鑑'), h('small', {}, '意味・対処法・どこが悪そうか・取扱説明書のどこを見るか')),
    h('button', { cls: 'step', on: { click: () => search(map) } }, h('b', {}, '🔍 症状からさがす'), h('small', {}, '困っていることから、見る所と対処を調べる')),
    h('button', { cls: 'step', on: { click: reviewScreen } }, h('b', {}, '🔁 苦手の復習'), h('small', {}, weakTopics().length ? `最近まちがえた問題の種類が ${weakTopics().length} つあります` : '練習やテストでまちがえた問題が、ここにたまります')),
    h('button', { cls: 'step', on: { click: () => road(map) } }, h('b', {}, '🎓 整備士への道'), h('small', {}, '新しい資格の分け方・試験のしくみ・模擬テスト（30問）')),
    h('button', { cls: 'step', on: { click: () => summaries(map) } }, h('b', {}, '📚 まとめ読み'), h('small', {}, '全部の章のまとめを続けて読む（予習・見直しに）')),
    h('button', { cls: 'step', on: { click: () => lastMinute(map) } }, h('b', {}, '⏰ 試験直前'), h('small', {}, '二級の区分ごとに、まとめの行を1枚に')));
}
function chapter(n) {
  const C = CHAPTERS[n - 1], c = cs(n);
  // つぎにやるところ：見てさわる → 練習（3問正解まで）→ 確認テスト
  const nx = c.passed ? 0 : !c.lesson ? 1 : c.solved < 3 ? 2 : 3;
  const tag = (k) => k === nx ? h('span', { cls: 'next-tag' }, '▶ つぎはここ') : null;
  const cl = (k, done) => 'step' + (done ? ' done' : '') + (k === nx ? ' next' : '');
  screen(`第${n}章 ${C.title}`, map, h('p', { cls: 'guide' }, C.sub),
    h('button', { cls: cl(1, c.lesson), on: { click: () => lesson(n, 0) } }, tag(1), h('b', {}, '① 見てさわる'), h('small', {}, c.lesson ? '見た（もう一度見られます）' : '指で動かして、しくみを見る')),
    h('button', { cls: cl(2, false), on: { click: () => practice(n, 0, null) } }, tag(2), h('b', {}, '② 練習'), h('small', {}, `毎回ちがう問題。正解した数：${c.solved}` + (nx === 2 ? '（3問正解でテストへ）' : ''))),
    h('button', { cls: cl(3, c.passed), on: { click: () => test(n) } }, tag(3), h('b', {}, '③ 確認テスト（5問）'), h('small', {}, c.passed ? `合格（最高 ${c.best}/5）` : `${PASS}問正解で合格。次の章が開きます`)));
}

// ---------- 見てさわる ----------
function lesson(n, i) {
  const L = LESSONS[n], step = L[i], last = i === L.length - 1;
  const done = h('div', { cls: 'done', hidden: '', 'aria-live': 'polite' });
  const next = h('button', { cls: 'btn primary', on: { click: () => { if (last) { cs(n).lesson = true; store(); chapter(n); } else lesson(n, i + 1); } } }, last ? '終わり（章にもどる）' : 'つぎへ');
  const prev = i ? h('button', { cls: 'btn', on: { click: () => lesson(n, i - 1) } }, 'まえへ') : h('span');
  const host = h('div', { cls: 'toy-host' });
  let shown = false;
  const onChange = (s) => { if (shown || !step.goal) return; if (step.goal(s)) { shown = true; done.hidden = false; done.innerHTML = ''; done.append(h('b', {}, 'できた！ '), rich(step.done)); } };
  screen(`第${n}章 見てさわる`, () => chapter(n),
    h('div', { cls: 'dots' }, L.map((_, k) => h('span', { cls: k === i ? 'on' : '' }))),
    h('div', { cls: 'msg' + (step.summary ? ' memo' : '') }, step.summary ? rich(step.text) : todoRich(step.text)),
    n === 1 && i === 0 ? h('p', { cls: 'small' }, '💡 点線のことば（てこ・支点など）をタップすると、意味が出ます。') : null, host, done,
    h('div', { cls: 'actions' }, prev, next));
  const opt = Object.assign({}, step.opt, { onChange });
  if (step.toy === 'gear') gearToy(host, opt); else if (step.toy === 'lever') leverToy(host, opt); else if (step.toy === 'wrench') wrenchToy(host, opt); else if (step.toy === 'engine') engineToy(host, opt); else if (step.toy === 'fuel') fuelToy(host, opt); else if (step.toy === 'cool') coolToy(host, opt); else if (step.toy === 'oil') oilToy(host, opt); else if (step.toy === 'turbo') turboToy(host, opt); else if (step.toy === 'dpf') dpfToy(host, opt); else if (step.toy === 'urea') ureaToy(host, opt); else if (step.toy === 'batt') battToy(host, opt); else if (step.toy === 'charge') chargeToy(host, opt); else if (step.toy === 'drive') driveToy(host, opt); else if (step.toy === 'diff') diffToy(host, opt); else if (step.toy === 'air') airToy(host, opt); else if (step.toy === 'slope') slopeToy(host, opt); else if (step.toy === 'nutjob') nutJobToy(host, opt); else if (step.toy === 'mark') markToy(host, opt); else if (step.toy === 'check') checkToy(host, opt); else if (step.toy === 'steer') steerToy(host, opt); else if (step.toy === 'spring') springToy(host, opt); else if (step.toy === 'cal') calToy(host, opt); else if (step.toy === 'book') bookToy(host, opt); else if (step.toy === 'mgr') mgrToy(host, opt); else if (step.toy === 'tool') toolToy(host, opt); else if (step.toy === 'gap') gapToy(host, opt); else if (step.toy === 'scan') scanToy(host, opt); else if (step.toy === 'aim') aimToy(host, opt); else if (step.toy === 'light') lightToy(host, opt); else if (step.toy === 'battlv') battLevelToy(host, opt); else if (step.toy === 'wash') washToy(host, opt); else if (step.toy === 'level') levelToy(host, opt); else if (step.toy === 'truck') truckToy(host, Object.assign(opt, { goChapter: (c) => isOpen(c) ? chapter(c) : null, goLamp: (id) => lamp(LAMPS.find(x => x.id === id)) }));
  host.querySelectorAll('.toy-info').forEach(x => x.setAttribute('aria-live', 'polite')); // 見てさわるの説明が変わったら、読み上げにも伝える
}

// ---------- 問題の図（歯車をならべた絵。回らない） ----------
function figGears(ns) {
  const G = layoutGears(ns, 0, 0), h0 = 2 * (gearR(Math.max(...ns)) + MOD * 2) + 8;
  const total = G[G.length - 1].x + gearR(ns[ns.length - 1]) + MOD, W = Math.max(total + 16, 200);
  const svg = E('svg', { viewBox: `0 0 ${W} ${h0 + 22}`, class: 'fig', role: 'img', 'aria-label': `歯車${ns.length}つ` });
  const dx = (W - total) / 2, as = gearAngles(ns, 0);
  G.forEach((g, i) => {
    const grp = E('g', { transform: `translate(${g.x + dx} ${h0 / 2}) rotate(${as[i]})` }, svg);
    E('path', { d: gearPath(g.n), class: 'gear-body' + (i === 0 ? ' first' : '') }, grp);
    E('circle', { cx: 0, cy: 0, r: Math.max(5, gearR(g.n) * 0.22), class: 'gear-hub' }, grp);
    E('text', { x: g.x + dx, y: h0 + 16, class: 'gear-lab' }, svg).textContent = `歯${g.n}`;
  });
  return svg;
}

// ---------- 1問 ----------
function problemView(prob, ctx) {
  let answered = false;
  const fb = h('div', { cls: 'feedback', hidden: '', 'aria-live': 'polite' });
  const nextBtn = h('button', { cls: 'btn primary', hidden: '', on: { click: ctx.onNext } }, ctx.nextLabel);
  const list = h('div', { cls: 'choices' }, prob.choices.map((t, k) => h('button', { cls: 'btn choice', on: { click: () => {
    if (answered) return; answered = true;
    const ok = k === prob.answer;
    list.querySelectorAll('.choice').forEach((b, j) => { b.disabled = true; if (j === prob.answer) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
    fb.hidden = false; fb.className = 'feedback ' + (ok ? 'ok' : 'ng'); fb.innerHTML = '';
    fb.append(h('b', {}, ok ? '正解！' : 'ざんねん。正しい答えは「' + prob.choices[prob.answer] + '」'), h('p', {}, prob.explain));
    nextBtn.hidden = false; ctx.onResult(ok); nextBtn.focus({ preventScroll: true });
  } } }, t)));
  return [h('div', { cls: 'goal' }, h('b', {}, prob.title), h('p', {}, prob.text)), prob.fig ? h('div', { cls: 'fig-host' }, figGears(prob.fig.teeth)) : null, list, fb, h('div', { cls: 'actions' }, nextBtn)];
}
const sig = (p) => p.title + '|' + p.text;
// 練習：さいきん出た4問と同じ問題は、なるべく出さない（だめなら、1つ前と同じでなければよい）
const RECENT = {};
function nextProblem(n, i, last) {
  const name = PRACTICE[n][i % PRACTICE[n].length], rec = (RECENT[n] ??= []);
  let p = null;
  for (let k = 0; k < 30 && !p; k++) { const q = GENS[n][name](); if (!rec.includes(sig(q))) p = q; }
  for (let k = 0; k < 20 && !p; k++) { const q = GENS[n][name](); if (!last || sig(q) !== sig(last)) p = q; }
  if (!p) p = GENS[n][name]();
  rec.push(sig(p)); if (rec.length > 4) rec.shift();
  return p;
}

// ---------- 練習 ----------
function practice(n, i, last) {
  const prob = nextProblem(n, i, last);
  const counter = h('p', { cls: 'counter' }, `正解した数：${cs(n).solved}`);
  const toTest = h('button', { cls: 'step', hidden: '', on: { click: () => test(n) } }, h('b', {}, '③ 確認テストへ進む'), h('small', {}, `${PASS}問正解で合格。練習はいつでも続けられます`));
  const showTest = () => { toTest.hidden = !(cs(n).solved >= 3 && !cs(n).passed); };
  showTest();
  screen(`第${n}章 練習`, () => chapter(n), counter, ...problemView(prob, {
    nextLabel: 'つぎの問題', onNext: () => practice(n, i + 1, prob),
    onResult: (ok) => { record(n, PRACTICE[n][i % PRACTICE[n].length], ok, prob.title); if (!ok) return; cs(n).solved++; store(); counter.textContent = `正解した数：${cs(n).solved}`; showTest(); }
  }), toTest);
}

// ---------- 確認テスト ----------
function test(n) {
  const names = TEST[n].slice(), rec = [], used = new Set();
  const one = (k) => {
    let prob = GENS[n][names[k]]();
    for (let t = 0; t < 20 && used.has(sig(prob)); t++) prob = GENS[n][names[k]](); // 同じ問題が2回出ないように
    used.add(sig(prob));
    screen(`第${n}章 確認テスト ${k + 1}/${names.length}`, () => chapter(n), ...problemView(prob, {
      nextLabel: k < names.length - 1 ? 'つぎの問題' : '結果を見る', onNext: () => k < names.length - 1 ? one(k + 1) : result(),
      onResult: (ok) => { rec.push({ ok, prob }); record(n, names[k], ok, prob.title); }
    }));
  };
  const result = () => {
    const score = rec.filter(r => r.ok).length, pass = score >= PASS, c = cs(n);
    if (pass) c.passed = true; c.best = Math.max(c.best, score); store();
    const nextReady = ready(n + 1);
    const review = rec.map((r, i) => h('div', { cls: 'review-q ' + (r.ok ? 'ok' : 'ng') }, h('b', {}, `${i + 1}. ${r.ok ? '○' : '×'}　${r.prob.title}`),
      r.ok ? null : [h('p', { cls: 'small' }, r.prob.text), h('p', { cls: 'small' }, '答え：' + r.prob.choices[r.prob.answer] + '。' + r.prob.explain)]));
    screen(`第${n}章 確認テスト`, () => chapter(n),
      h('div', { cls: 'result ' + (pass ? 'ok' : 'ng') }, h('p', { cls: 'score' }, `${score} / ${names.length}`),
        h('p', {}, pass ? (nextReady ? '合格！ 次の章が開きました。' : CHAPTERS[n] ? '合格！ 次の章は、いま作っているところです。' : '合格！ これで全部の章に合格です。おつかれさまでした。') : 'あと少し。練習してから、もう一度ためそう。')),
      rec.some(r => !r.ok) ? h('p', { cls: 'small' }, 'ふりかえり（まちがえた問題は、答えと説明つき）') : null, ...review,
      rec.some(r => !r.ok) ? h('button', { cls: 'step', on: { click: reviewScreen } }, h('b', {}, '🔁 苦手の復習へ'), h('small', {}, 'まちがえた問題の種類を、まとめて練習できます')) : null,
      pass && nextReady ? h('button', { cls: 'step next-up', on: { click: () => chapter(n + 1) } }, h('span', { cls: 'next-label' }, '▶ つぎの章へ'), h('b', {}, `第${n + 1}章 ${CHAPTERS[n].title}`), h('small', {}, cs(n + 1).lesson ? '練習と確認テストへ' : '見てさわるから始めよう')) : null,
      h('div', { cls: 'actions' }, h('button', { cls: 'btn', on: { click: () => test(n) } }, 'もう一度'), h('button', { cls: 'btn' + (pass && nextReady ? '' : ' primary'), on: { click: map } }, '章の地図へ')));
  };
  one(0);
}

// ---------- ことば ----------
// ---------- 警告灯の図鑑 ----------
const svgEl = (html) => { const d = document.createElement('span'); d.className = 'lamp-ic-w'; d.innerHTML = html; return d; };
function lamps() {
  screen('警告灯の図鑑', title,
    h('p', { cls: 'guide' }, '点いたときの意味と、どうすればよいか。絵は例で、本物の形や色はメーカー・車でちがいます。かならず、その車の取扱説明書でも確かめてください。'),
    h('p', { cls: 'small' }, '赤：ただちに安全な場所に止める必要があるもの（シートベルトのように、すぐにすることを知らせる赤もある）　黄：注意が必要なもの（対処はランプごとに見る）'),
    h('div', { cls: 'lamp-list' }, LAMPS.map(L => h('button', { cls: 'lamp-card ' + L.color, on: { click: () => lamp(L) } }, svgEl(lampSvg(L, 44)), h('span', { cls: 'lamp-n' }, h('b', {}, L.name), h('small', {}, L.means))))),
    h('button', { cls: 'step', on: { click: () => lampPractice(0, null) } }, h('b', {}, '練習：警告灯クイズ'), h('small', {}, '絵を見て名前を答える／点いたらどうする'))
  );
}
function lamp(L) {
  screen(L.name, lamps,
    h('div', { cls: 'lamp-head ' + L.color }, svgEl(lampSvg(L, 72)), h('div', {}, h('b', {}, L.name), h('p', { cls: 'small' }, L.head || (L.color === 'red' ? '赤：ただちに安全な場所に止める' : '黄：注意（対処法をよく見る）')))),
    h('h3', { cls: 'wg' }, '意味'), h('p', {}, L.means),
    h('h3', { cls: 'wg' }, '対処法'), h('ol', { cls: 'lamp-ol' }, L.action.map(a => h('li', {}, a))),
    h('h3', { cls: 'wg' }, 'どこが悪そうか'), h('p', {}, L.where),
    h('h3', { cls: 'wg' }, '取扱説明書で見る所'), h('p', {}, `その車の取扱説明書の${L.manual}。手順や表示は車ごとにちがいます。`),
    h('p', { cls: 'small' }, `出典：${L.src}`),
    h('div', { cls: 'actions' }, isOpen(L.ch) ? h('button', { cls: 'btn', on: { click: () => chapter(L.ch) } }, `第${L.ch}章でしくみを見る`) : h('span'), h('button', { cls: 'btn primary', on: { click: lamps } }, '図鑑にもどる')));
}
function lampPractice(i, last) {
  let prob; for (let k = 0; k < 20; k++) { prob = lampQuiz(); if (!last || prob.text + prob.lamp !== last.text + last.lamp) break; }
  const L = prob.lamp ? LAMPS.find(x => x.id === prob.lamp) : null;
  const view = problemView(prob, { nextLabel: 'つぎの問題', onNext: () => lampPractice(i + 1, prob), onResult: () => {} });
  if (L) view.splice(1, 0, h('div', { cls: 'fig-host lamp-fig' }, svgEl(lampSvg(L, 96))));
  screen('警告灯クイズ', lamps, ...view);
}

// ことばのよみ（漢字のことばを、ひらがなでもさがせるように）
const YOMI = { '支点': 'してん', '歯車': 'はぐるま', '減速': 'げんそく', '上死点': 'じょうしてん', '下死点': 'かしてん', '行程': 'こうてい', '吸気': 'きゅうき', '圧縮': 'あっしゅく', '膨張（燃焼）': 'ぼうちょう ねんしょう', '排気': 'はいき', '冷却水': 'れいきゃくすい', '潤滑': 'じゅんかつ', '油圧警告灯': 'ゆあつけいこくとう', '尿素水': 'にょうそすい', '尿素SCR': 'にょうそ', '低硫黄軽油': 'ていいおうけいゆ', '直列': 'ちょくれつ', '並列': 'へいれつ', '充電警告灯': 'じゅうでんけいこくとう', '変速機': 'へんそくき', '補助ブレーキ': 'ほじょぶれーき', '排気ブレーキ': 'はいきぶれーき', '車輪脱落': 'しゃりんだつらく', '左後輪': 'ひだりこうりん', '増し締め': 'ましじめ', '規定トルク': 'きていとるく', '日常点検': 'にちじょうてんけん', '定期点検': 'ていきてんけん', '整備管理者': 'せいびかんりしゃ', '保安基準': 'ほあんきじゅん', '使用者': 'しようしゃ', '点検整備記録簿': 'てんけんせいびきろくぼ', '緩衝装置': 'かんしょうそうち', 'かじ取り装置': 'かじとりそうち', '電子制御装置': 'でんしせいぎょそうち', '特定整備': 'とくていせいび', '灯火装置': 'とうかそうち', '前照灯': 'ぜんしょうとう', '制動灯': 'せいどうとう', '尾灯': 'びとう', '番号灯': 'ばんごうとう', '方向指示器': 'ほうこうしじき', '後退灯': 'こうたいとう', '点検ハンマ': 'てんけんはんま' };
// ---------- 症状からさがす ----------
// 書き方がちがっても見つかるように、カタカナをひらがなにそろえ、ことばごとに一部一致で点数をつけて、点数の高い順に出す（電気の学校と同じ）
const kana = (t) => t.normalize('NFKC').toLowerCase().replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/[\s、。・,.!?！？「」（）()／]/g, '');
// 「エアコン」の中の「エア」のように、長いカタカナのことばの一部だけ（2文字以下）では当てない
const insideKata = (w, q) => /^[\u30a0-\u30ffー]{1,2}$/.test(w) && (q.match(/[\u30a0-\u30ffー]{2,}/g) || []).some(r => r !== w && r.includes(w));
export function searchSymptoms(q) {
  const toks = q.split(/[\s　、,]+/).map(kana).filter(Boolean);
  if (!toks.length) return [];
  // 「エンジン」「高い」など、どの症状にも出てくる広いことばだけで当たったものは出さない（ほかに当たりがない時だけ使う）
  const GEN = ['エンジン', '高温', '高い', '低い', '点灯', '点いた', '警告', '警告灯', '異常', 'ランプ', '出る', '出た', '走行', '運転'].map(kana);
  const score = (useGen) => SYMPTOMS.map(x => { const ws = [...x.words, x.s].filter(w => !insideKata(w, q)).map(kana).filter(w => w.length >= 2 && (useGen || !GEN.includes(w))); let sc = 0, hit = 0;
    toks.forEach(t => { let h = 0; ws.forEach(w => { if (t.includes(w)) { sc += w.length; h = 1; } else if (t.length >= 2 && w.includes(t)) { sc += t.length; h = 1; } }); hit += h; });
    return { x, sc, hit }; }).filter(o => o.sc > 0);
  let r = score(false); if (!r.length && toks.every(t => GEN.includes(t))) r = score(true);
  // 入れたことばのうち、いくつに当たったか（hit）を先に、つぎに当たりの長さ（sc）でならべる
  return r.sort((a, b) => b.hit - a.hit || b.sc - a.sc).map(o => o.x);
}
// 1文字ずつ同じ長さでそろえる（場所がずれないように）：全角半角・大文字小文字・カタカナ→ひらがな
const kc = (c) => { const n = c.normalize('NFKC').toLowerCase()[0] || c; return /[\u30a1-\u30f6]/.test(n) ? String.fromCharCode(n.charCodeAt(0) - 0x60) : n; };
const plain = (t) => String(t || '').replace(/[【】]/g, '');
function textIndex() {
  const out = [];
  CHAPTERS.forEach(C => (LESSONS[C.no] || []).forEach((st, i) => {
    const t = plain(st.text) + (st.done ? '\n' + plain(typeof st.done === 'string' ? st.done : '') : '');
    out.push({ where: `第${C.no}章 ${C.title} ／ 見てさわる ${i + 1}`, text: t, go: isOpen(C.no) ? () => lesson(C.no, i) : (st.summary ? () => summaries(search) : null), goLabel: isOpen(C.no) ? 'ここを開く' : 'まとめ読みで見る', note: `第${C.no}章が開くと見られます（前の章に合格すると開きます）。` });
  }));
  WORDS.forEach(w => out.push({ where: `ことば「${w[0]}」`, text: w[0] + '：' + w[1], go: () => wordPop(w), goLabel: 'ことばを見る' }));
  LAMPS.forEach(L => out.push({ where: `警告灯の図鑑「${L.name}」`, text: [L.name, L.means, ...[].concat(L.action || []), L.where].filter(Boolean).map(plain).join('\n'), go: () => lamp(L), goLabel: '図鑑で見る' }));
  CHECKS.forEach(c => out.push({ where: `日常点検の項目（${c.area}）「${c.item}」`, text: [c.item, 'よい例：' + c.ok, 'よくない例：' + c.ng, c.fix].filter(Boolean).join('\n'), go: isOpen(11) ? () => chapter(11) : null, goLabel: '第11章を見る', note: '第11章が開くと見られます。' }));
  SYMPTOMS.forEach(x => out.push({ where: `症状「${x.s}」`, text: x.s + '\nまず：' + x.do + (x.path ? '\n' + x.path.t + '：' + x.path.parts.join(' → ') : ''), go: null, note: 'この画面の上の「症状」にもあります。' }));
  return out;
}
let TEXT_IDX = null;
// 「・」や空白は無視してくらべる（「ファンベルト」で「ファン・ベルト」も見つかる）。見つけた場所は元の文の位置にもどす
const SKIP = /[・･\s\u3000]/;
function squash(t) { const a = Array.from(t), k = [], map = []; a.forEach((c, i) => { if (!SKIP.test(c)) { k.push(kc(c)); map.push(i); } }); return { k: k.join(''), map }; }
function findText(toks) {
  if (!TEXT_IDX) TEXT_IDX = textIndex();
  const ks = toks.map(t => squash(t).k).filter(Boolean);
  const res = [];
  TEXT_IDX.forEach(e => {
    const sq = squash(e.text); const pos = ks.map(k => sq.k.indexOf(k));
    if (ks.length && pos.every(p => p >= 0)) { const a = sq.map[pos[0]], b = sq.map[pos[0] + ks[0].length - 1]; res.push(Object.assign({}, e, { at: a, len: b - a + 1 })); }
  });
  return res;
}
const EXTRA_TERMS = ['噴射', '異常', '漏れ', '水漏れ', 'ホース', 'ベルト', 'EGR', '警告灯', 'オイル', '冷却水', 'ブレーキ', 'タイヤ', 'ナット', 'バッテリ', 'ラジエータ', 'ポンプ', 'フィルタ', 'ランプ', '点滅', '点灯', '煙', '音', '臭い', 'エンジン', 'ハンドル', '圧力', '空気', 'エア', '燃料', '軽油', '尿素', 'すす', 'DPF', 'SCR', 'ターボ', 'クラッチ', 'ワイパー', 'ウォッシャ', 'ライト', 'ヘッドライト', '灯火', '始動', 'セルモーター', 'スターター', '黒煙', '白煙', '排気', '振動', '異音'];
let VOCAB = null;
function splitTerms(q) {
  if (!VOCAB) { const v = new Set(EXTRA_TERMS); SYMPTOMS.forEach(x => x.words.forEach(w => v.add(w))); WORDS.forEach(w => v.add(w[0].split(/[（(]/)[0])); LAMPS.forEach(L => v.add(L.name)); VOCAB = [...v].filter(w => squash(w).k.length >= 1).sort((a, b) => squash(b).k.length - squash(a).k.length); }
  const qk = squash(q).k, got = [];
  VOCAB.forEach(w => { const k = squash(w).k; if (k.length >= (/[^\u0000-\u00ff]/.test(w) ? 1 : 2) && qk.includes(k) && !insideKata(w, q) && !got.some(g => squash(g).k.includes(k))) got.push(w); });
  // 辞書にないことば（例：ライト）は、文の中のカタカナ・漢字・英字のかたまり（2文字以上）を使う
  const runs = (q.match(/[\u30a0-\u30ffー]{2,}|[\u4e00-\u9fff]{2,}|[A-Za-z0-9]{2,}/g) || []).filter(r => !got.some(g => squash(g).k.includes(squash(r).k) || squash(r).k.includes(squash(g).k)));
  // 言いかえ：かからない→始動、黒い煙→黒煙 など
  SYN.forEach(([from, to]) => { if (qk.includes(squash(from).k) && !got.includes(to)) got.push(to); });
  if (!TEXT_IDX) TEXT_IDX = textIndex();
  const somewhere = w => { const k = squash(w).k; return TEXT_IDX.some(e => squash(e.text).k.includes(k)); };
  const cand = got.concat(runs).filter(somewhere), long = cand.filter(w => squash(w).k.length >= 2);
  return (long.length ? long : cand).sort((a, b) => (qk.indexOf(squash(a).k) + 999) % 999 - (qk.indexOf(squash(b).k) + 999) % 999);
}
const SYN = [['かからない', '始動'], ['かかりにくい', '始動'], ['黒い煙', '黒煙'], ['白い煙', '白煙'], ['点かない', '点灯'], ['つかない', '点灯'], ['キュルキュル', '異音'], ['キーキー', '異音'], ['鳴く', '異音'], ['鳴る', '異音']];
// 「異常」「漏れ」などは、どの章にも出てくる広いことば。これだけで当たった所は出さない（順番を上げるのにだけ使う）
const WEAK = ['異常', '漏れ', '点灯', '点滅', '警告', '故障', '不良', '音', '煙', '臭い', 'ランプ', '点く', '出た', '出る', '重い', '振動', '動かない', '高い', '低い', '減る', '異音'];
const isWeak = t => WEAK.some(w => squash(w).k === squash(t).k);
function findAny(terms) {
  if (!TEXT_IDX) TEXT_IDX = textIndex();
  const strong = terms.filter(t => !isWeak(t)), main = strong.length ? strong : terms;
  const ks = terms.map(t => squash(t).k), mk = main.map(t => squash(t).k);
  const all = TEXT_IDX.map(e => { const sq = squash(e.text); const pos = ks.map(k => sq.k.indexOf(k));
    const ms = mk.filter(k => sq.k.includes(k)).length; if (!ms) return null;
    const n = pos.filter(p => p >= 0).length; const j = pos.findIndex((p, i) => p >= 0 && mk.includes(ks[i]));
    return Object.assign({}, e, { n, ms, at: sq.map[pos[j]], len: sq.map[pos[j] + ks[j].length - 1] - sq.map[pos[j]] + 1 }); })
    .filter(Boolean);
  // 大事なことばが全部そろっている所があれば、そこだけ出す（尿素噴射異常→「尿素」と「噴射」が両方ある所）
  // そのあとに、いちばん前のことば（尿素噴射異常なら「尿素」）がある所を「関係する所」としてつなげる
  const full = all.filter(f => f.ms === mk.length).sort((a, b) => b.n - a.n);
  if (!full.length || mk.length === 1) return all.sort((a, b) => b.ms - a.ms || b.n - a.n);
  const rel = all.filter(f => f.ms < mk.length && squash(f.text).k.includes(mk[0])).map(f => Object.assign(f, { rel: true }));
  return full.concat(rel);
}
function snip(text, at, len) {
  const a = Array.from(text), s0 = Math.max(0, at - 30), e0 = Math.min(a.length, at + len + 50);
  return h('span', {}, (s0 ? '…' : '') + a.slice(s0, at).join(''), h('mark', {}, a.slice(at, at + len).join('')), a.slice(at + len, e0).join('') + (e0 < a.length ? '…' : ''));
}
function search(back) {
  const input = h('input', { type: 'search', cls: 'search-in', placeholder: '例：水温、尿素噴射異常、EGR、ファンベルト', 'aria-label': '症状をさがす' });
  const list = h('div', {});
  const draw = () => {
    const q = input.value.trim(); list.innerHTML = '';
    const hits = q ? searchSymptoms(q) : SYMPTOMS;
    (q ? hits : SYMPTOMS).forEach(x => list.append(h('div', { cls: 'sym' }, h('b', {}, x.s), h('p', {}, 'まず：' + x.do),
      x.path ? h('div', { cls: 'sym-path' }, h('p', { cls: 'sym-pt' }, '🔧 ' + x.path.t), h('ol', {}, x.path.parts.map(pt => h('li', {}, pt))), h('p', { cls: 'small' }, '出典：' + x.path.src)) : null,
      x.lamp ? h('button', { cls: 'btn toy-b', on: { click: () => lamp(LAMPS.find(l => l.id === x.lamp)) } }, '警告灯の図鑑で見る') : null,
      ...[].concat(x.ch || []).filter(isOpen).map(c => h('button', { cls: 'btn toy-b', on: { click: () => chapter(c) } }, `第${c}章を見る`)))));
    if (q && !hits.length) list.prepend(h('div', { cls: 'sym' }, h('p', { id: 'nosym' }, '症状の一覧には、近いものがありませんでした。下の「📖 アプリの中で…」に、そのことばが出てくる所を出しています。'),
      h('button', { cls: 'btn toy-b', on: { click: () => { input.value = ''; draw(); } } }, '症状をぜんぶ見る')));
    // アプリの中で、入れたことばが出てくる所（ことばごとに、ぜんぶの章・ことば・警告灯から）
    const toks = q.split(/[\s　、,]+/).filter(t => t.length >= 2 || /[^\u0000-\u00ff]/.test(t));
    if (toks.length) {
      let found = findText(toks), used = toks;
      // そのままの文で見つからないときは、文の中のことば（例：尿素噴射異常→尿素・噴射・異常）に分けてさがす
      if (!found.length) { const ts = splitTerms(q); if (ts.length) { used = ts; found = findAny(ts); } }
      const main = used.filter(t => !isWeak(t)), weak = used.filter(isWeak);
      list.append(h('h3', { cls: 'wg', id: 'ft-head' }, `📖 アプリの中で「${(main.length ? main : used).join('」「')}」が出てくる所（${found.length}か所）`));
      if (main.length && weak.length) list.append(h('p', { cls: 'small' }, `「${weak.join('」「')}」は、いろいろな所に出てくることばなので、これだけの所は出していません。`));
      if (!found.length && !hits.length && document.getElementById('nosym')) document.getElementById('nosym').textContent = '症状の一覧にも、アプリの中にも、近いものが見つかりませんでした。ことばを短くするか、別の言い方でさがしてみよう。わからないときは、安全な場所に止めて、整備管理者や整備工場に相談してください。';
      if (!found.length) list.append(h('p', { cls: 'small' }, '見つかりませんでした。ことばを短くしてみよう（ひらがな・カタカナはどちらでも同じに見ます）。'));
      let relHead = false;
      found.slice(0, 60).forEach(f => { if (f.rel && !relHead) { relHead = true; list.append(h('p', { cls: 'small' }, `▼ ここから下は「${(used.filter(t => !isWeak(t))[0]) || used[0]}」だけが出てくる、関係する所`)); } list.append(h('div', { cls: 'sym ft' }, h('p', { cls: 'ft-where' }, f.where), h('p', {}, snip(f.text, f.at, f.len)), f.go ? h('button', { cls: 'btn toy-b', on: { click: f.go } }, f.goLabel) : h('p', { cls: 'small' }, f.note || ''))); });
      if (found.length > 60) list.append(h('p', { cls: 'small' }, `ほかに${found.length - 60}か所あります。ことばを足して、しぼりこんでください。`));
    }
  };
  input.addEventListener('input', draw);
  screen('🔍 症状からさがす', back || map, h('p', { cls: 'guide' }, '困っていることのことばを入れると、近い症状と、まずすること、関係する部品の通り道が出ます。下には、アプリの中でそのことばが出てくる所も、ぜんぶ出ます。ここにないことや、わからないときは、安全な場所に止めて、整備管理者や整備工場に相談してください。'), input, list);
  draw();
}

function words() {
  const input = h('input', { type: 'search', cls: 'search-in', placeholder: '例：トルク、歯車', 'aria-label': 'ことばをさがす' });
  const list = h('div', {});
  const draw = () => {
    const q = kana(input.value.trim()); list.innerHTML = '';
    WORD_GROUPS.forEach(([g, names]) => {
      const ws = names.map(nm => WORDS.find(w => w[0] === nm)).filter(w => w && (!q || kana(w[0] + w[1] + (YOMI[w[0]] || '')).includes(q)));
      if (ws.length) list.append(h('h3', { cls: 'wg' }, g), h('dl', { cls: 'words' }, ws.map(w => [h('dt', {}, w[0]), h('dd', {}, w[1])])));
    });
    if (!list.firstChild) list.append(h('p', { cls: 'small' }, '見つかりませんでした。ことばを短くしてみよう（ひらがなでもさがせます）。'));
  };
  input.addEventListener('input', draw);
  screen('ことば', title, h('p', { cls: 'guide' }, 'アプリに出てくることばの意味です。文の中の点線のことばをタップしても、同じ説明が出ます。'), input, list);
  draw();
}


// ---------- 📚 まとめ読み（全部の章のまとめを続けて読む。章の合格に関係なく読める） ----------
function summaries(back) {
  const B = typeof back === 'function' ? back : map;
  const jump = h('div', { cls: 'sum-jump' }, CHAPTERS.map(C => h('a', { href: '#sum' + C.no, on: { click: (e) => { e.preventDefault(); const t = document.getElementById('sum' + C.no); if (t) t.scrollIntoView({ behavior: 'smooth' }); } } }, String(C.no))));
  const secs = CHAPTERS.map(C => {
    const cards = (LESSONS[C.no] || []).filter(st => st.summary);
    return h('section', { cls: 'sum-ch', id: 'sum' + C.no }, h('h2', {}, `第${C.no}章 ${C.title}`), h('p', { cls: 'small' }, C.sub),
      ...cards.map(st => h('div', { cls: 'msg memo' }, rich(st.text))),
      isOpen(C.no) ? h('button', { cls: 'btn toy-b', on: { click: () => chapter(C.no) } }, `第${C.no}章へ（見てさわる・練習）`) : h('p', { cls: 'small' }, 'この章の見てさわる・練習は、前の章に合格すると開きます。'));
  });
  screen('📚 まとめ読み', B, h('p', { cls: 'guide' }, '全部の章の「まとめ」を、続けて読めます。章の合格に関係なく、予習や見直しに使えます。番号を押すと、その章へとびます。'), jump, ...secs);
}

// ---------- ⏰ 試験直前（二級（総合）の5区分ごとに、まとめの行を1枚に） ----------
function lastMinute(back) {
  const B = typeof back === 'function' ? back : map;
  const lines = (n) => (LESSONS[n] || []).filter(st => st.summary && /^まとめ/.test(st.text)).flatMap(st => st.text.split('\n').filter(l => /^・/.test(l)));
  const secs = NIKYU.map(A => {
    const chs = [...new Set(A.pool.map(p => p[0]).filter(n => typeof n === 'number'))];
    return h('section', { cls: 'sum-ch' }, h('h2', {}, A.a),
      ...chs.map(n => { const L = lines(n); return L.length ? h('div', { cls: 'msg memo' }, h('div', { cls: 'sum-t' }, `第${n}章 ${CHAPTERS[n - 1].title}`), rich(L.join('\n'))) : null; }));
  });
  const lampT = h('div', { cls: 'msg memo' }, h('div', { cls: 'sum-t' }, '警告灯（まずすること）'), rich(LAMPS.map(L => `・${L.name}（${L.color === 'red' ? '赤' : '黄'}）：${L.action[0]}`).join('\n')));
  screen('⏰ 試験直前', B, h('p', { cls: 'guide' }, '二級（総合）の学科の区分ごとに、各章の「まとめ」の行だけを集めました。区分の分け方は、このアプリの練習用の分け方です。'), ...secs, h('section', { cls: 'sum-ch' }, h('h2', {}, '電子制御装置（警告灯）'), lampT));
}

// ---------- 整備士への道 ----------
// もどり先：最初の画面から来たら最初の画面、章の地図から来たら地図。下の画面から戻ってきたときは前のまま
let roadBack = map;
function road(back) {
  if (typeof back === 'function') roadBack = back;
  const m = save.mock;
  screen('🎓 整備士への道', roadBack,
    h('p', { cls: 'guide' }, `整備士の資格は、令和9年1月1日から分け方が変わります。国の資料で確かめた内容だけをのせています（${CHECKED}に確認）。受ける前に、国土交通省や整備振興会の最新の案内で確かめてください。`),
    h('button', { cls: 'step', on: { click: roadKinds } }, h('b', {}, '① 新しい資格の分け方'), h('small', {}, '今までの資格が、どの資格になるか')),
    h('button', { cls: 'step', on: { click: () => roadExam(3) } }, h('b', {}, '② 試験のしくみ（三級・二級）'), h('small', {}, '学科と実技の分野、合格の基準')),
    h('button', { cls: 'step', on: { click: roadPath } }, h('b', {}, '③ 資格を取るまでの道のり'), h('small', {}, '実務経験 → 学科 → 実技')),
    h('button', { cls: 'step' + (m.best >= MOCK_PASS ? ' done' : ''), on: { click: mock } }, h('b', {}, `④ 模擬テスト（${MOCK_N}問）`),
      h('small', {}, m.tries ? `最高 ${m.best}/${MOCK_N}（${MOCK_PASS}問以上で合格の目安）` : `第1〜17章の問題から出ます。${MOCK_PASS}問以上で合格の目安`)),
    h('button', { cls: 'step' + (save.nikyu.passed ? ' done' : ''), on: { click: nikyu } }, h('b', {}, `⑤ 二級（総合）の練習（${NIKYU_N}問）`),
      h('small', {}, save.nikyu.tries ? `最高 ${save.nikyu.best}/${NIKYU_N}（${NIKYU_PASS}問以上、かつ区分ごとに4割以上で合格の目安）` : `学科の5つの区分から出ます。${NIKYU_PASS}問以上、かつ区分ごとに4割以上で合格の目安`)),
    h('div', { cls: 'road-src' }, h('b', {}, '出典'), h('ul', {}, SOURCES.map(x => h('li', {}, x)))));
}
function roadKinds() {
  screen('新しい資格の分け方', road,
    h('p', { cls: 'guide' }, '令和9年1月1日から、今までの資格が次のようにまとまります。新しい規則での試験は、早くて令和9年3月から（一級は令和10年3月から）です。'),
    ...KINDS.map(k => h('div', { cls: 'road-kind' }, h('span', { cls: 'road-lv' }, k.lv),
      h('div', { cls: 'road-old' }, k.old.map(o => h('span', {}, o))), h('div', { cls: 'road-arrow', 'aria-hidden': 'true' }, '↓'),
      h('div', { cls: 'road-new' }, h('b', {}, k.now), k.note ? h('small', {}, k.note) : null))),
    h('p', { cls: 'small' }, 'ディーゼル車の二級は、今までの「二級ジーゼル自動車整備士」が「二級自動車整備士（総合）」にまとまります。'),
    h('div', { cls: 'actions' }, h('button', { cls: 'btn primary', on: { click: () => roadExam(3) } }, '試験のしくみへ')));
}
function roadExam(lv) {
  const X = EXAMS[lv], G = X.gaku;
  const tabs = h('div', { cls: 'toy-btns' }, [3, 2].map(v => h('button', { cls: 'btn toy-b' + (v === lv ? ' on' : ''), 'aria-pressed': v === lv ? 'true' : 'false', on: { click: () => roadExam(v) } }, v === 3 ? '三級（総合）' : '二級（総合）')));
  const part = (title, P) => h('div', { cls: 'road-part' }, h('b', {}, title), h('ol', {}, P.areas.map(a => h('li', {}, a))),
    h('p', { cls: 'small' }, `合格：${P.full}点満点中${P.pass}点以上` + (P.each ? '。さらに、それぞれの分野の配点の40％以上が必要。' : '。')));
  // 合格ラインを動かして見る
  const val = h('b', { cls: 'road-val' }), bar = h('div', { cls: 'road-bar' }), fill = h('div', { cls: 'road-fill' }), line = h('div', { cls: 'road-line' });
  bar.append(fill, line); line.style.left = (G.pass / G.full * 100) + '%';
  const msg = h('p', { cls: 'road-msg', 'aria-live': 'polite' });
  const range = h('input', { type: 'range', min: 0, max: G.full, step: 1, value: G.pass - 1, cls: 'road-range', 'aria-label': '学科の点数' });
  const draw = () => {
    const v = Number(range.value), ok = v >= G.pass;
    val.textContent = `${v}点 / ${G.full}点`; fill.style.width = (v / G.full * 100) + '%'; fill.className = 'road-fill ' + (ok ? 'ok' : 'ng');
    msg.textContent = ok ? `合格ライン（${G.pass}点）以上です。` + (G.each ? 'ただし二級は、分野ごとに配点の40％以上も必要です。' : '') : `合格ライン（${G.pass}点）まで、あと${G.pass - v}点。`;
  };
  range.addEventListener('input', draw); draw();
  screen('試験のしくみ', road, tabs, h('h2', { cls: 'road-h' }, X.name),
    part('学科試験の分野', G),
    h('div', { cls: 'road-try' }, h('p', {}, '学科の点数を動かして、合格ライン（赤い線）を見てみよう。'), val, bar, range, msg),
    part('実技試験の分野', X.jitsu),
    h('p', { cls: 'small' }, '問題の数・1問の点数・試験時間は、確かめた資料に書いていないので、ここにはのせていません。このアプリで多く扱っているのは「エンジン等」「シャシ」にあたる仕組みです。法規は第13章、整備機器等は第14章で、入口だけ扱っています。' + (lv === 2 ? '電子制御装置は第15章で入口だけ扱っています。5つの区分ごとの練習は「⑤ 二級（総合）の練習」でできます。' : '')),
    h('div', { cls: 'actions' }, h('button', { cls: 'btn', on: { click: road } }, 'もどる'), h('button', { cls: 'btn primary', on: { click: roadPath } }, '道のりへ')));
}
function roadPath() {
  screen('資格を取るまでの道のり', road,
    h('ol', { cls: 'road-path' }, PATH.map(x => h('li', {}, h('b', {}, x.t), h('p', {}, x.d)))),
    h('p', { cls: 'small' }, 'くわしい受験の条件や日程は、国土交通省（各地の運輸局）や、各都道府県の自動車整備振興会の案内で確かめてください。'),
    h('div', { cls: 'actions' }, h('button', { cls: 'btn', on: { click: road } }, 'もどる'), h('button', { cls: 'btn primary', on: { click: mock } }, '模擬テストへ')));
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function mock() {
  const plan = [];
  for (const n in MOCK_PLAN) shuffle(TEST[n].slice()).slice(0, MOCK_PLAN[n]).forEach(name => plan.push([Number(n), name]));
  const rec = [], used = new Set();
  const one = (k) => {
    const [n, name] = plan[k];
    let prob = GENS[n][name]();
    for (let t = 0; t < 20 && used.has(sig(prob)); t++) prob = GENS[n][name](); // 同じ問題が2回出ないように
    used.add(sig(prob));
    screen(`模擬テスト ${k + 1}/${plan.length}`, () => k === 0 ? road() : overlay([h('h3', {}, '模擬テストをやめますか？'), h('p', {}, 'ここまでの答えは消えます。'), h('button', { cls: 'btn primary', on: { click: road } }, 'やめる')], 'つづける'),
      h('p', { cls: 'counter' }, `第${n}章から`), ...problemView(prob, {
        nextLabel: k < plan.length - 1 ? 'つぎの問題' : '結果を見る', onNext: () => k < plan.length - 1 ? one(k + 1) : result(),
        onResult: (ok) => { rec.push({ ok, prob, n }); record(n, name, ok, prob.title); }
      }));
  };
  const result = () => {
    const score = rec.filter(r => r.ok).length, pass = score >= MOCK_PASS;
    save.mock.tries++; save.mock.best = Math.max(save.mock.best, score); store();
    const byCh = {}; rec.forEach(r => { const b = byCh[r.n] = byCh[r.n] || [0, 0]; b[1]++; if (r.ok) b[0]++; });
    const weak = Object.keys(byCh).map(Number).filter(n => byCh[n][0] < byCh[n][1]);
    screen('模擬テストの結果', road,
      h('div', { cls: 'result ' + (pass ? 'ok' : 'ng') }, h('p', { cls: 'score' }, `${score} / ${plan.length}`),
        h('p', {}, pass ? `合格の目安（${MOCK_PASS}問）をこえました！` : `合格の目安は${MOCK_PASS}問。あと${MOCK_PASS - score}問。`),
        h('p', { cls: 'small' }, '1問1点として数えています。本番の問題ではなく、このアプリの問題です。')),
      h('div', { cls: 'mock-ch' }, Object.keys(byCh).map(n => h('div', { cls: 'mock-row' + (byCh[n][0] < byCh[n][1] ? ' ng' : '') }, h('span', {}, `第${n}章 ${CHAPTERS[n - 1].title}`), h('b', {}, `${byCh[n][0]}/${byCh[n][1]}`)))),
      weak.length ? h('p', { cls: 'small' }, 'まちがえた章（赤）を練習しよう。ふりかえり：') : null,
      ...rec.map((r, i) => r.ok ? null : h('div', { cls: 'review-q ng' }, h('b', {}, `${i + 1}. ×　第${r.n}章 ${r.prob.title}`), h('p', { cls: 'small' }, r.prob.text), h('p', { cls: 'small' }, '答え：' + r.prob.choices[r.prob.answer] + '。' + r.prob.explain),
        isOpen(r.n) ? h('button', { cls: 'btn toy-b', on: { click: () => practice(r.n, 0, null) } }, `第${r.n}章の練習へ`) : null)),
      weak.length ? h('button', { cls: 'step', on: { click: reviewScreen } }, h('b', {}, '🔁 苦手の復習へ'), h('small', {}, 'まちがえた問題の種類を、まとめて練習できます')) : null,
      h('div', { cls: 'actions' }, h('button', { cls: 'btn', on: { click: mock } }, 'もう一度'), h('button', { cls: 'btn primary', on: { click: road } }, 'もどる')));
  };
  one(0);
}

// ---------- 二級（総合）の練習 ----------
const need = (A) => Math.ceil(A.n * NIKYU_EACH - 1e-9); // 区分ごとの4割（切り上げ）
function nikyuPlan() {
  const plan = [];
  NIKYU.forEach((A, ai) => {
    const pool = shuffle(A.pool.slice()), got = [];
    while (got.length < A.n) got.push(...shuffle(pool.slice()).slice(0, A.n - got.length));
    got.forEach(([n, name]) => plan.push({ ai, n, name }));
  });
  return shuffle(plan);
}
function nikyuIntro() {
  return h('div', { cls: 'mock-ch' }, NIKYU.map(A => h('div', { cls: 'mock-row' }, h('span', {}, A.a), h('b', {}, `${A.n}問（${need(A)}問以上）`))));
}
function nikyu() {
  screen('二級（総合）の練習', road,
    h('p', { cls: 'guide' }, `二級（総合）の学科の5つの区分から、${NIKYU_N}問出します。${NIKYU_PASS}問以上で、しかも区分ごとに4割以上正解すると、合格の目安です。`),
    nikyuIntro(),
    h('p', { cls: 'small' }, '区分の名前と合格の基準（満点の7割以上、かつ区分ごとに配点の4割以上）は、国の資料（自動車整備士技能検定規則の細目）のものです。問題の数と、区分ごとの問題の数は、このアプリが決めた練習用で、本番の数ではありません。問題も本番の問題ではなく、このアプリの問題です。'),
    h('div', { cls: 'actions' }, h('button', { cls: 'btn', on: { click: road } }, 'もどる'), h('button', { cls: 'btn primary', on: { click: nikyuRun } }, 'はじめる')));
}
function nikyuRun() {
  const plan = nikyuPlan(), rec = [], used = new Set();
  const one = (k) => {
    const P = plan[k], isLamp = P.n === 'lamp';
    const gen = isLamp ? lampQuiz : GENS[P.n][P.name];
    let prob = gen();
    for (let t = 0; t < 20 && used.has(sig(prob) + (prob.lamp || '')); t++) prob = gen(); // 同じ問題が2回出ないように
    used.add(sig(prob) + (prob.lamp || '')); window.__nk = { a: prob.answer, s: sig(prob) + (prob.lamp || '') }; // テスト用
    const view = problemView(prob, {
      nextLabel: k < plan.length - 1 ? 'つぎの問題' : '結果を見る', onNext: () => k < plan.length - 1 ? one(k + 1) : result(),
      onResult: (ok) => { rec.push({ ok, prob, P }); if (!isLamp) record(P.n, P.name, ok, prob.title); }
    });
    const L = prob.lamp ? LAMPS.find(x => x.id === prob.lamp) : null;
    if (L) view.splice(1, 0, h('div', { cls: 'fig-host lamp-fig' }, svgEl(lampSvg(L, 96))));
    screen(`二級の練習 ${k + 1}/${plan.length}`, () => k === 0 ? nikyu() : overlay([h('h3', {}, '二級の練習をやめますか？'), h('p', {}, 'ここまでの答えは消えます。'), h('button', { cls: 'btn primary', on: { click: road } }, 'やめる')], 'つづける'),
      h('p', { cls: 'counter' }, `${NIKYU[P.ai].a}（${isLamp ? '警告灯の図鑑' : `第${P.n}章`}から）`), ...view);
  };
  const result = () => {
    const score = rec.filter(r => r.ok).length;
    const by = NIKYU.map(() => [0, 0]); rec.forEach(r => { by[r.P.ai][1]++; if (r.ok) by[r.P.ai][0]++; });
    const short = NIKYU.filter((A, i) => by[i][0] < need(A));
    const pass = score >= NIKYU_PASS && !short.length;
    save.nikyu.tries++; save.nikyu.best = Math.max(save.nikyu.best, score); if (pass) save.nikyu.passed = true; store();
    const msg = pass ? '合格の目安をこえました！'
      : score < NIKYU_PASS ? `合格の目安は${NIKYU_PASS}問。あと${NIKYU_PASS - score}問。` + (short.length ? `さらに「${short.map(A => A.a).join('」「')}」が4割に足りません。` : '')
      : `合計は${NIKYU_PASS}問をこえましたが、「${short.map(A => A.a).join('」「')}」が4割に足りません。二級は区分ごとの4割も必要です。`;
    screen('二級の練習の結果', road,
      h('div', { cls: 'result ' + (pass ? 'ok' : 'ng') }, h('p', { cls: 'score' }, `${score} / ${plan.length}`), h('p', {}, msg),
        h('p', { cls: 'small' }, '1問1点として数えています。問題の数は練習用で、本番の数ではありません。')),
      h('div', { cls: 'mock-ch' }, NIKYU.map((A, i) => h('div', { cls: 'mock-row' + (by[i][0] < need(A) ? ' ng' : '') }, h('span', {}, A.a + (by[i][0] < need(A) ? '（4割に足りない）' : '')), h('b', {}, `${by[i][0]}/${by[i][1]}`)))),
      rec.some(r => !r.ok) ? h('p', { cls: 'small' }, 'ふりかえり：') : null,
      ...rec.map((r, i) => r.ok ? null : h('div', { cls: 'review-q ng' }, h('b', {}, `${i + 1}. ×　${NIKYU[r.P.ai].a}　${r.prob.title}`), h('p', { cls: 'small' }, r.prob.text), h('p', { cls: 'small' }, '答え：' + r.prob.choices[r.prob.answer] + '。' + r.prob.explain),
        r.P.n === 'lamp' ? h('button', { cls: 'btn toy-b', on: { click: lamps } }, '警告灯の図鑑へ') : isOpen(r.P.n) ? h('button', { cls: 'btn toy-b', on: { click: () => practice(r.P.n, 0, null) } }, `第${r.P.n}章の練習へ`) : null)),
      h('div', { cls: 'actions' }, h('button', { cls: 'btn', on: { click: nikyuRun } }, 'もう一度'), h('button', { cls: 'btn primary', on: { click: road } }, 'もどる')));
  };
  one(0);
}

// ---------- 🔁 苦手の復習 ----------
function record(n, name, ok, title) {
  const k = n + ':' + name, v = save.rev[k] = save.rev[k] || { a: [], t: '' };
  v.a.unshift(ok ? 1 : 0); v.a.length = Math.min(v.a.length, 5); if (title) v.t = title; store();
}
// 苦手＝最近5回のうちまちがいがあり、正解率が8割未満。まちがいの多い順
function weakTopics() {
  return Object.entries(save.rev).map(([k, v]) => { const [n, name] = k.split(':'); return { k, n: Number(n), name, v }; })
    .filter(w => GENS[w.n] && GENS[w.n][w.name] && w.v.a.includes(0) && w.v.a.reduce((x, y) => x + y, 0) / w.v.a.length < 0.8)
    .map(w => Object.assign(w, { ng: w.v.a.filter(x => !x).length })).sort((x, y) => y.ng - x.ng || x.n - y.n);
}
function reviewScreen() {
  const W = weakTopics();
  screen('🔁 苦手の復習', map, h('p', { cls: 'guide' }, '練習・確認テスト・模擬テストで、最近まちがえた問題の種類をまとめて練習します。続けて正解すると（最近5回の正解が8割になると）、ここから消えます。'),
    ...(W.length ? [
      h('button', { cls: 'step', on: { click: () => reviewPractice(W.flatMap(w => Array(w.ng).fill(w)), null) } }, h('b', {}, `苦手な${W.length}種類をまぜて練習`), h('small', {}, 'まちがいの多いものほど、よく出ます')),
      h('p', { cls: 'small' }, '問題の種類ごと（最近の結果：○正解 ×まちがい、左が新しい）'),
      h('div', { cls: 'chapters' }, W.map(w => h('button', { cls: 'chap', on: { click: () => reviewPractice([w], null) } },
        h('span', { cls: 'chap-no' }, String(w.n)), h('span', { cls: 'chap-t' }, h('b', {}, w.v.t || `第${w.n}章`), h('small', {}, `第${w.n}章 ${CHAPTERS[w.n - 1].title}`)), h('span', { cls: 'badge' }, w.v.a.map(x => x ? '○' : '×').join('')))))]
      : [h('div', { cls: 'result ok' }, h('p', {}, 'いま、苦手な問題はありません。'), h('p', { cls: 'small' }, '練習やテストでまちがえると、ここに出ます。'))]));
}
function reviewPractice(pool, last) {
  const w = pool[Math.floor(Math.random() * pool.length)];
  let prob = GENS[w.n][w.name]();
  for (let t = 0; t < 20 && last && sig(prob) === sig(last); t++) prob = GENS[w.n][w.name]();
  screen('🔁 苦手の復習', reviewScreen, h('p', { cls: 'counter' }, `第${w.n}章 ${CHAPTERS[w.n - 1].title}から`), ...problemView(prob, {
    nextLabel: 'つぎの問題', onNext: () => reviewPractice(pool, prob),
    onResult: (ok) => record(w.n, w.name, ok, prob.title)
  }));
}

window.__dbg = { summaries, lastMinute, reviewScreen, nikyu, nikyuRun, nikyuPlan, road, roadKinds, roadExam, roadPath, mock, lesson, chapter, practice, test, map, words, lamps, lampPractice, search, searchSymptoms, GENS, LESSONS };
title();
