import { GENS16, LESSON16 } from '../js/ch16.js';
import { WORDS } from '../js/content.js';
let bad = 0, n = 0; const fail = (m) => { bad++; if (bad < 20) console.log('NG', m); };
for (const [name, g] of Object.entries(GENS16)) for (let i = 0; i < 3000; i++) {
  const p = g(); n++;
  if (!p.title || !p.text || !p.explain) fail(name + ' text');
  if (new Set(p.choices).size !== p.choices.length || p.choices.length < 3) fail(name + ' choices ' + p.choices);
  if (!(p.answer >= 0 && p.answer < p.choices.length)) fail(name + ' answer');
  if (/undefined|NaN/.test(p.text + p.explain + p.choices.join())) fail(name + ' bad');
}
// レッスンの【ことば】は、すべて「ことば」にある（同じ名前で）
for (const st of LESSON16) for (const m of (st.text + (st.done || "")).matchAll(/【([^】]+)】/g)) if (!WORDS.find(w => w[0] === m[1])) fail('word ' + m[1]);
console.log(n + ' ch16 problems, ' + bad + ' bad');
// 正解の文が、選択肢の中に1つだけ（同じ問題の中で、正解とまちがいが入れかわっていない）
const seen = new Map();
for (const [name, g] of Object.entries(GENS16)) for (let i = 0; i < 2000; i++) { const p = g(), k = p.text + '|' + [...p.choices].sort().join(), a = p.choices[p.answer]; if (seen.has(k) && seen.get(k) !== a) fail('answer changes ' + k); seen.set(k, a); }
console.log('answer-consistency done, bad', bad);
