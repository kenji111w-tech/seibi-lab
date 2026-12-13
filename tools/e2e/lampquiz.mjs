// 警告灯クイズを400問つくり、選択肢の重なり・正解なし・同じ絵の灯が2つ選択肢に入る（見分けられない）ことがないかを見る
import { LAMPS, lampQuiz } from '../../js/lamps.js';
const by = {}; LAMPS.forEach(l => { const k = l.icon + '|' + l.color + '|' + (l.blink || ''); (by[k] ??= []).push(l.name); });
const same = Object.values(by).filter(v => v.length > 1); if (same.length) console.log('同じ絵', same);
let bad = 0;
for (let i = 0; i < 400; i++) {
  const q = lampQuiz();
  if (new Set(q.choices).size !== q.choices.length || q.answer < 0) bad++;
  if (q.lamp) { const L = LAMPS.find(y => y.id === q.lamp); const s = LAMPS.filter(x => x.icon === L.icon && x.color === L.color && !!x.blink === !!L.blink).map(x => x.name); if (q.choices.filter(c => s.includes(c)).length > 1) bad++; }
}
console.log(`灯 ${LAMPS.length}  問題400  まずいもの ${bad}`);
