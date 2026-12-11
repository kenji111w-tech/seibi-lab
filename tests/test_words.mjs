// 全章のレッスン文・症状・図鑑・トラックの説明にある【ことば】が、「ことば」に同じ名前で全部あるか。
// 「ことば」のグループに入っている名前も、すべて WORDS にあるか。WORDS の名前に重なりがないか。
import { WORDS, WORD_GROUPS, CHAPTERS } from '../js/content.js';
const names = new Set(WORDS.map(w => w[0]));
let bad = 0; const fail = (m) => { bad++; console.log('NG', m); };
const texts = [];
for (let n = 1; n <= CHAPTERS.length; n++) {
  const m = await import(`../js/ch${n}.js`);
  for (const st of m['LESSON' + n]) texts.push([`第${n}章`, (st.text || '') + (st.done || '')]);
}
// 症状・図鑑・トラックの説明は点線のことばにしない画面なので、【】が残っていたらまちがい
const plain = [];
const { SYMPTOMS } = await import('../js/ch11.js'); for (const s of SYMPTOMS) plain.push(['症状', s.s + s.do]);
const { LAMPS } = await import('../js/lamps.js'); for (const l of LAMPS) plain.push(['図鑑 ' + l.name, JSON.stringify(l)]);
const { TPARTS } = await import('../js/truck.js'); for (const t of TPARTS) plain.push(['トラック ' + t.name, t.role]);
for (const [where, t] of plain) if (/【|】/.test(t)) fail(where + ' に【】がある');
// アプリ（app.js の rich）と同じ探し方：同じ名前 → 前が同じ → ふくむ
const find = (k) => WORDS.find(x => x[0] === k) || WORDS.find(x => x[0].startsWith(k)) || WORDS.find(x => x[0].includes(k));
const loose2 = new Set();
const missing = new Set();
for (const [where, t] of texts) for (const m of t.matchAll(/【([^】]+)】/g)) { const w = find(m[1]); if (!w && !missing.has(m[1])) { missing.add(m[1]); fail(`${where}：【${m[1]}】が「ことば」にない`); } else if (w && w[0] !== m[1]) loose2.add(`${m[1]}→${w[0]}`); }
for (const [g, list] of WORD_GROUPS) for (const w of list) if (!names.has(w)) fail(`グループ「${g}」の ${w} が WORDS にない`);
if (names.size !== WORDS.length) fail('WORDS に同じ名前が2つある');
for (const w of WORDS) if (!w[1] || w[1].length < 8) fail('説明が短すぎる ' + w[0]);
const grouped = new Set(WORD_GROUPS.flatMap(g => g[1])); const loose = WORDS.filter(w => !grouped.has(w[0])).map(w => w[0]);
console.log('名前がちがうままつながることば：' + ([...loose2].join('、') || 'なし'));
console.log(`ことば ${WORDS.length}語、グループ外 ${loose.length}語${loose.length ? '（' + loose.join('・') + '）' : ''}、NG ${bad}`);
// 章の番号の参照（警告灯・トラックの部品・症状）が、ある章を指しているか。第10章の問題は第10章までの装置だけ
const N = CHAPTERS.length, refs = [];
LAMPS.forEach(l => refs.push(['図鑑 ' + l.name, l.ch])); TPARTS.forEach(t => refs.push(['トラック ' + t.name, t.ch])); SYMPTOMS.forEach(s => [].concat(s.ch || []).forEach(c => refs.push(['症状 ' + s.s, c])));
for (const [w, c] of refs) if (c != null && !(Number.isInteger(c) && c >= 1 && c <= N)) fail(`${w} の章 ${c} がない`);
const { GENS10 } = await import('../js/ch10.js');
for (let i = 0; i < 3000; i++) for (const g of Object.values(GENS10)) { const p = g(); for (const t of TPARTS.filter(t => t.ch > 10)) if ((p.text + p.choices.join()).includes(t.name)) { fail('第10章の問題に、まだ学んでいない ' + t.name); break; } }
console.log(`章の参照 ${refs.length}件を確かめた。NG ${bad}`);
