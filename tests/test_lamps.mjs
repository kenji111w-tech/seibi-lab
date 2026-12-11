import { LAMPS, lampQuiz } from '../js/lamps.js';
let bad = 0; const fail = (m) => { bad++; if (bad < 10) console.log('NG', m); };
for (const L of LAMPS) { for (const k of ['id', 'name', 'color', 'icon', 'means', 'where', 'manual', 'src']) if (!L[k]) fail(L.id + ' ' + k); if (!L.action.length) fail(L.id + ' action'); if (!(L.ch >= 1)) fail(L.id + ' ch'); }
if (new Set(LAMPS.map(l => l.id)).size !== LAMPS.length) fail('dup id');
for (let i = 0; i < 5000; i++) { const p = lampQuiz(); if (new Set(p.choices).size !== p.choices.length || p.choices.length < 3) fail('choices ' + p.choices); if (!(p.answer >= 0)) fail('answer'); if (/undefined/.test(p.text + p.explain + p.choices)) fail('undef'); }
console.log(LAMPS.length + ' lamps, 5000 quiz, ' + bad + ' bad');
