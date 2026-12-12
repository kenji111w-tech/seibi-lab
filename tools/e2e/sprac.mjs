// 練習で同じ問題が続かないか（app.js の nextProblem と同じ出し方＝さいきんの4問をさけるを、各章 300問ずつまねる）。node tools/e2e/sprac.mjs
// 「続けて」＝1つ前と同じ、「近く」＝3問以内に同じ
const sig = (p) => p.title + '|' + p.text;
let bad = 0;
for (let n = 1; n <= 17; n++) {
  const m = await import(`../../js/ch${n}.js`);
  const G = Object.entries(m).find(([k]) => k.startsWith('GENS'))[1], P = Object.entries(m).find(([k]) => k.startsWith('PRACTICE'))[1];
  let last = null, hist = [], same1 = 0, near = 0, N = 300, kinds = new Set();
  for (let i = 0; i < N; i++) {
    const name = P[i % P.length]; let p = null; const rec = hist.slice(-4);
    for (let k = 0; k < 30 && !p; k++) { const q = G[name](); if (!rec.includes(sig(q))) p = q; }
    for (let k = 0; k < 20 && !p; k++) { const q = G[name](); if (!last || sig(q) !== sig(last)) p = q; }
    if (!p) p = G[name]();
    const s = sig(p); kinds.add(s);
    if (last && s === sig(last)) same1++;
    if (hist.slice(-3).includes(s)) near++;
    hist.push(s); last = p;
  }
  if (same1) bad++;
  console.log(`第${n}章  ちがう問題 ${kinds.size}種  続けて同じ ${same1}  3問以内に同じ ${near}/${N}`);
}
console.log(bad ? 'NG' : 'OK');
