import { GENS3, LESSON3 } from '../js/ch3.js';
import { FLOW, FPARTS } from '../js/fuel.js';
import { WORDS } from '../js/content.js';
let bad = 0, n = 0; const fail = (m) => { bad++; if (bad < 20) console.log('NG', m); };
for (const [name, g] of Object.entries(GENS3)) for (let i = 0; i < 3000; i++) {
  const p = g(); n++;
  if (!p.title || !p.text || !p.explain) fail(name + ' text');
  if (new Set(p.choices).size !== p.choices.length || p.choices.length < 3) fail(name + ' choices ' + p.choices);
  if (!(p.answer >= 0 && p.answer < p.choices.length)) fail(name + ' answer');
  if (/undefined|NaN/.test(p.text + p.explain + p.choices.join())) fail(name + ' bad');
  if (name === 'order') { const a = p.text.match(/「(.+?)」/)[1]; const i2 = FLOW.map(id => FPARTS.find(q => q.id === id).name).indexOf(a); const exp = FPARTS.find(q => q.id === FLOW[p.text.includes('手前') ? i2 - 1 : i2 + 1]).name; if (p.choices[p.answer] !== exp) fail('order ' + a); }
}
// レッスンの【ことば】は、すべて「ことば」にある（同じ名前で）
for (const st of LESSON3) for (const m of st.text.matchAll(/【([^】]+)】/g)) if (!WORDS.find(w => w[0] === m[1])) fail('word ' + m[1]);
console.log(n + ' ch3 problems, ' + bad + ' bad');
