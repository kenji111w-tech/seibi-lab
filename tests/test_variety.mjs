// どの練習問題の作り方も、2種類以上の問題を作れるか（「つぎの問題」で同じ問題が続かないように）
import { CHAPTERS } from '../js/content.js';
let bad = 0;
for (let n = 1; n <= CHAPTERS.length; n++) {
  const m = await import(`../js/ch${n}.js`);
  for (const [k, g] of Object.entries(m['GENS' + n])) {
    const seen = new Set(); for (let i = 0; i < 300; i++) { const p = g(); seen.add(p.title + '|' + p.text); }
    if (seen.size < 2) { bad++; console.log(`NG 第${n}章 ${k}：問題が${seen.size}種類しかない`); }
  }
}
console.log('variety checked, bad ' + bad);
