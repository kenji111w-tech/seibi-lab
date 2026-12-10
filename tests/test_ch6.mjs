import { GENS6, LESSON6 } from '../js/ch6.js';
import { WORDS } from '../js/content.js';
let bad = 0, n = 0; const fail = (m) => { bad++; if (bad < 20) console.log('NG', m); };
for (const [name, g] of Object.entries(GENS6)) for (let i = 0; i < 3000; i++) {
  const p = g(); n++;
  if (!p.title || !p.text || !p.explain) fail(name + ' text');
  if (new Set(p.choices).size !== p.choices.length || p.choices.length < 3) fail(name + ' choices ' + p.choices);
  if (!(p.answer >= 0 && p.answer < p.choices.length)) fail(name + ' answer');
  if (/undefined|NaN/.test(p.text + p.explain + p.choices.join())) fail(name + ' bad');
}
// レッスンの【ことば】は、すべて「ことば」にある（同じ名前で）
for (const st of LESSON6) for (const m of st.text.matchAll(/【([^】]+)】/g)) if (!WORDS.find(w => w[0] === m[1])) fail('word ' + m[1]);
console.log(n + ' ch6 problems, ' + bad + ' bad');
// 直列・並列の答え
import('../js/ch6.js').then(({ GENS6 }) => { let b = 0; for (let i = 0; i < 3000; i++) { const p = GENS6.volt(); const [, v, n, how] = p.text.match(/(\d+)Vのバッテリーを(\d+)個、(直列|並列)/); const exp = how === '直列' ? v * n : +v; if (p.choices[p.answer] !== exp + 'V') b++; } console.log('volt check bad', b); });
