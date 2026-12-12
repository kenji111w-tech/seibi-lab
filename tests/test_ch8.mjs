import { GENS8, LESSON8 } from '../js/ch8.js';
import { WORDS } from '../js/content.js';
let bad = 0, n = 0; const fail = (m) => { bad++; if (bad < 20) console.log('NG', m); };
for (const [name, g] of Object.entries(GENS8)) for (let i = 0; i < 3000; i++) {
  const p = g(); n++;
  if (!p.title || !p.text || !p.explain) fail(name + ' text');
  if (new Set(p.choices).size !== p.choices.length || p.choices.length < 3) fail(name + ' choices ' + p.choices);
  if (!(p.answer >= 0 && p.answer < p.choices.length)) fail(name + ' answer');
  if (/undefined|NaN/.test(p.text + p.explain + p.choices.join())) fail(name + ' bad');
  if (name === 'order') { const P = ['コンプレッサ', 'エア・タンク', 'ブレーキ・バルブ', 'ブレーキ・チャンバ'], a = p.text.match(/「(.+?)」/)[1], k = P.indexOf(a);
    if (p.choices[p.answer] !== P[p.text.includes('手前') ? k - 1 : k + 1]) fail('order ' + p.text); }
}
// レッスンの【ことば】は、すべて「ことば」にある（同じ名前で）
for (const st of LESSON8) for (const m of st.text.matchAll(/【([^】]+)】/g)) if (!WORDS.find(w => w[0] === m[1])) fail('word ' + m[1]);
console.log(n + ' ch8 problems, ' + bad + ' bad');
