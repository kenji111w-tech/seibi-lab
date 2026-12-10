// 第2章：行程と弁の表、練習問題の答え
import { STAGES, stageAt, valves } from '../js/engine.js';
import { GENS2 } from '../js/ch2.js';
let bad = 0, n = 0; const fail = (m) => { bad++; if (bad < 20) console.log('NG', m); };
const exp = (d) => ['吸気', '圧縮', '膨張（燃焼）', '排気'][Math.floor((d % 720) / 180)];
for (let d = 0; d < 1440; d += 5) { if (stageAt(d).name !== exp(d)) fail('stage ' + d); const v = valves(d), k = stageAt(d).key; if (v.intake !== (k === 'in') || v.exhaust !== (k === 'ex')) fail('valve ' + d); }
for (const [name, g] of Object.entries(GENS2)) for (let i = 0; i < 3000; i++) {
  const p = g(); n++;
  if (!p.title || !p.text || !p.explain) fail(name + ' text');
  if (new Set(p.choices).size !== p.choices.length) fail(name + ' dup ' + p.choices);
  if (!(p.answer >= 0 && p.answer < p.choices.length)) fail(name + ' answer');
  if (/undefined|NaN/.test(p.text + p.explain + p.choices.join())) fail(name + ' bad');
  const a = p.choices[p.answer];
  if (name === 'angle') { const d = Number(p.text.match(/(\d+)度/)[1]); if (a !== exp(d)) fail('angle ' + d + ' ' + a); }
  if (name === 'revs' && p.title === '燃焼の回数') { const r = Number(p.text.match(/(\d+)回転/)[1]); if (a !== r / 2 + '回') fail('burn ' + p.text); }
  if (name === 'order') { const names = STAGES.map(s => s.name), i = names.findIndex(x => p.text.includes('「' + x + '」')); if (a !== names[(i + 1) % 4]) fail('order ' + p.text); }
  if (name === 'piston') { const up = /「(圧縮|排気)」/.test(p.text); if (a !== (up ? '下死点から上死点へ上がる' : '上死点から下死点へ下がる')) fail('piston ' + p.text); }
}
console.log(n + ' ch2 problems, ' + bad + ' bad');
