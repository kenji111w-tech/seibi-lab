// 第1章の練習問題：選択肢が4つ（しくみ・向きは2〜3つ）で重ならない、正解が1つ、答えの数が正しい
import { GENS1 } from '../js/ch1.js';
import { gearAngles, lastTurns } from '../js/mech.js';
let bad = 0, n = 0; const fail = (m) => { bad++; if (bad < 20) console.log('NG', m); };
for (const [name, g] of Object.entries(GENS1)) for (let i = 0; i < 3000; i++) {
  const p = g(); n++;
  if (!p.title || !p.text || !p.explain) fail(name + ' text');
  if (!Array.isArray(p.choices) || p.choices.length < 2) fail(name + ' choices');
  if (new Set(p.choices).size !== p.choices.length) fail(name + ' dup ' + p.choices);
  if (!(p.answer >= 0 && p.answer < p.choices.length)) fail(name + ' answer');
  if (/undefined|NaN|Infinity/.test(p.text + p.explain + p.choices.join())) fail(name + ' bad word ' + p.text);
  // 答えの数を、問題の数から計算しなおして確かめる
  const nums = (p.text.match(/[0-9.]+/g) || []).map(Number), ans = parseFloat(p.choices[p.answer]);
  if (name === 'lever') { const [a, load, b] = nums; if (Math.abs(ans - load * a / b) > 0.01) fail('lever ' + p.text + ' ' + ans); }
  if (name === 'speed') { const [n1, k, n2] = nums; if (Math.abs(ans - k * n1 / n2) > 0.01) fail('speed ' + p.text); }
  if (name === 'gtorque') { const [n1, T, n2] = nums; if (Math.abs(ans - T * n2 / n1) > 0.01) fail('gtorque ' + p.text); }
  if (name === 'torque') { const [x, y] = nums; const exp = p.title === 'トルクを求める' ? y * x : x / y; if (Math.abs(ans - exp) > 0.01) fail('torque ' + p.text + ' ' + ans + ' ' + exp); }
  if (name === 'direction') { const m = nums[0], first = p.text.includes('時計回りに回すと') && !p.text.includes('反時計回りに回すと') ? '時計回り' : '反時計回り';
    const exp = (m - 1) % 2 === 0 ? first : (first === '時計回り' ? '反時計回り' : '時計回り'); if (p.choices[p.answer] !== exp) fail('dir ' + p.text);
    if (Math.sign(lastTurns(p.fig.teeth, 1)) !== ((m - 1) % 2 ? -1 : 1)) fail('dir sim'); }
}
// 歯車のかみ合わせ：回しても、かみ合う所の歯の位置関係が変わらない（左が歯なら右はすき間）
for (const ns of [[12, 24], [12, 18, 24], [15, 45], [20, 30, 12, 36]]) for (let a = 0; a < 720; a += 7) {
  const as = gearAngles(ns, a);
  for (let i = 1; i < ns.length; i++) {
    const fL = (((0 - as[i - 1]) / (360 / ns[i - 1])) % 1 + 1) % 1, fR = (((180 - as[i]) / (360 / ns[i])) % 1 + 1) % 1;
    if (Math.abs(((fL + fR) % 1) - 0.5) > 1e-6) fail('mesh ' + ns + ' ' + a + ' ' + fL + ' ' + fR);
  }
}
console.log(n + ' ch1 problems, ' + bad + ' bad');
// 答えは、まるめのない数（小数2けたまでで、ぴったり）
for (const [name, g] of Object.entries(GENS1)) for (let i = 0; i < 2000; i++) { const p = g(); const v = parseFloat(p.choices[p.answer]); if (!isNaN(v) && Math.abs(v * 100 - Math.round(v * 100)) > 1e-9) console.log('NG round', name, p.text); }
for (const [name, g] of Object.entries(GENS1)) for (let i = 0; i < 2000; i++) { const p = g(); if (/[0-9]\.[0-9]{3,}|\.6[67]回転|\.3[3]回転/.test(p.explain)) console.log('NG inexact', name, p.explain); }
