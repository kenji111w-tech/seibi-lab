// 第14章 道具と測る器具（整備機器等の入口）：見てさわる と 練習問題
// 道具の使いみちは国土交通省「自動車の点検及び整備に関する手引」（docs/FACTS.md 第14章）。
import { TOOLS, TASKS } from './tools14.js?v=2026.12.11-128';
const pick = (a) => a[Math.random() * a.length | 0];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const quiz = (topic, title, text, right, wrongs, explain) => { const list = shuffle([right, ...wrongs]); return { kind: 'quiz', topic, title, text, choices: list, answer: list.indexOf(right), explain }; };

export const LESSON14 = [
  { text: '点検では、目で見るだけでなく、道具や測る器具を使います。どの点検にどの道具を使うかは、国土交通省の「自動車の点検及び整備に関する手引」に書いてあります。\n・ホイール・ナットなどの緩みを確かめる：【点検ハンマ】\n・ゆるみを確かめる：スパナ\n・決まった力で締める：【トルクレンチ】\n・長さやすき間を測る：スケール、【シックネス・ゲージ】、ディプス・ゲージ\n・圧力を測る：タイヤ・ゲージ、圧力計\n・電子の診断を読む：【スキャンツール】', summary: true },
  { text: 'しごとカードに合う道具をタップしよう。5つ正解できるかな。',
    toy: 'tool', goal: (s) => s.right >= 5,
    done: '同じ「緩みを見る」でも、日常点検のホイール・ナットは点検ハンマ、定期点検の取付けの緩みはスパナ、のように使い分けます。' },
  { text: 'ブレーキ・ドラムとライニングのすき間を、【シックネス・ゲージ】（うすい板のたば）で測ろう。入る板と入らない板のさかいめをさがします。',
    toy: 'gap', goal: (s) => s.ok,
    done: '入る板のうち一番厚いものが、すき間の大きさの目安です。規定の値は、その車の整備要領書で確かめます。' },
  { text: 'まとめ（道具と測る器具）\n・日常点検：点検ハンマ（ホイール・ナットの緩み）、タイヤ・ゲージ（空気圧）、空気圧力計、スケール（ブレーキ・チャンバのストローク）、シックネス・ゲージ（ドラムとライニングのすき間）\n・定期点検：スパナ（ギヤ・ボックスなどの取付けの緩み、リーフ・スプリングのUボルトの緩み）、トルクレンチ（【規定トルク】で締める）、スケール（ブレーキ・ペダルの遊び）、ディプス・ゲージ（溝の深さ）、圧力計（エア漏れ）、スキャンツール（車載式故障診断装置の結果を読む）\n・数値の規定は、その車の整備要領書で', summary: true }
];

function which() {
  const [task, ans] = pick(TASKS);
  const others = shuffle(Object.keys(TOOLS).filter(k => k !== ans)).slice(0, 3).map(k => TOOLS[k]);
  return quiz('which', '使う道具', `${task}とき、使う道具は？（国土交通省の手引）`, TOOLS[ans], others, `${TOOLS[ans]}を使います。`);
}
function use() {
  const ids = Object.keys(TOOLS).filter(k => TASKS.some(t => t[1] === k)), id = pick(ids);
  const mine = TASKS.filter(t => t[1] === id).map(t => t[0]), right = pick(mine);
  const wrongs = shuffle(TASKS.filter(t => t[1] !== id).map(t => t[0])).slice(0, 3);
  return quiz('use', '道具の使いみち', `「${TOOLS[id]}」を使うしごとは？（国土交通省の手引）`, right, wrongs, `${TOOLS[id]}は、${mine.join('、')}ときなどに使います。`);
}
function gap() {
  const steps = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], i = Math.random() * (steps.length - 1) | 0, a = steps[i], b = steps[i + 1];
  const f = (v) => v.toFixed(1) + 'mm';
  return quiz('gap', 'すき間を測る', `シックネス・ゲージで測ると、${f(a)} の板は入り、${f(b)} の板は入らなかった。すき間はおよそ？（数値は例）`, `${f(a)}くらい`, [`${f(b)}より大きい`, `${f(a)}より小さい`], `入る板のうち一番厚い ${f(a)} が、すき間の目安です。${f(b)} は入らないので、それより小さいすき間です。`);
}
export const GENS14 = { which, use, gap };
export const PRACTICE14 = ['which', 'use', 'gap', 'which', 'use', 'which'];
export const TEST14 = ['which', 'use', 'gap', 'which', 'use'];
