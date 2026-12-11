import { GENS7, LESSON7 } from '../js/ch7.js';
import { WORDS } from '../js/content.js';
let bad = 0, n = 0; const fail = (m) => { bad++; if (bad < 20) console.log('NG', m); };
for (const [name, g] of Object.entries(GENS7)) for (let i = 0; i < 3000; i++) {
  const p = g(); n++;
  if (!p.title || !p.text || !p.explain) fail(name + ' text');
  if (new Set(p.choices).size !== p.choices.length || p.choices.length < 3) fail(name + ' choices ' + p.choices);
  if (!(p.answer >= 0 && p.answer < p.choices.length)) fail(name + ' answer');
  if (/undefined|NaN/.test(p.text + p.explain + p.choices.join())) fail(name + ' bad');
}
// レッスンの【ことば】は、すべて「ことば」にある（同じ名前で）
for (const st of LESSON7) for (const m of st.text.matchAll(/【([^】]+)】/g)) if (!WORDS.find(w => w[0] === m[1])) fail('word ' + m[1]);
console.log(n + ' ch7 problems, ' + bad + ' bad');
import('../js/ch7.js').then(({ GENS7 }) => { let b = 0;
  for (let i = 0; i < 3000; i++) { const p = GENS7.ratio(); const n = (p.text.match(/\d+/g) || []).map(Number); const a = parseFloat(p.choices[p.answer]);
    const exp = p.title === '変速と回転' ? n[1] / n[2] : n[0] * n[1]; if (Math.abs(a - exp) > 1e-9) { b++; if (b < 5) console.log(p.text, a, exp); } }
  for (let i = 0; i < 3000; i++) { const p = GENS7.diff(); const a = parseFloat(p.choices[p.answer]); if (p.text.includes('外側')) { const inner = parseFloat(p.text.match(/内側のタイヤが([\d.]+)回転/)[1]); if (Math.abs(a - (2 - inner)) > 1e-9) b++; } else if (a !== 1) b++; }
  console.log('ratio/diff check bad', b); });
