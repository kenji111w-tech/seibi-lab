// 第7章 力を伝える：見てさわる と 練習問題（ギア比などの数は例）
const pick = (a) => a[Math.random() * a.length | 0];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const quiz = (topic, title, text, right, wrongs, explain) => { const list = shuffle([right, ...wrongs]); return { kind: 'quiz', topic, title, text, choices: list, answer: list.indexOf(right), explain }; };
const fmt = (x) => (Math.round(x * 100) / 100).toString();

export const LESSON7 = [
  { text: 'エンジンの力は、【クラッチ】→【変速機】→【プロペラシャフト】→【デフ】→ 後輪 と伝わります（エンジンが前で、後輪を回す車の場合）。いまはクラッチが切れています。「クラッチをつなぐ」を押して、後輪が回るのを見よう。',
    toy: 'drive', goal: (s) => s.moved,
    done: 'クラッチは、エンジンを回したまま、力を切ったりつないだりする部品です。ペダルをふむと切れて、エンジンの力がタイヤへ伝わらなくなります。' },
  { text: '【変速機】は、第1章の歯車と同じしくみで、回転とトルクを変えます。クラッチをつないだまま、1速と3速をくらべよう。',
    toy: 'drive', goal: (s) => s.tried >= 2,
    done: '1速は大きく減速するので、タイヤはゆっくり、力は大きく（重い荷物で発進するとき）。高いギアは、速く回るかわりに力は小さめ。' },
  { text: 'カーブでは、外側のタイヤの方が長い道のりを走ります。左右のタイヤが同じだけ回ると、うまく曲がれません。【デフ】が、左右の回転の差を作ります。右カーブと左カーブを選んでみよう。',
    toy: 'diff', goal: (s) => s.seen >= 3,
    done: 'ふつうのデフでは、左右のタイヤの回転の平均が、デフの回転と同じになります。トラックでは、後ろから車の下をのぞくと、デフのケースが見えます。\n（たとえ）運動会の行進でカーブを曲がるとき、外側の人は大また、内側の人は小またで歩くように、デフが左右のタイヤの回り方に差をつけます。' },
  { text: 'まとめ（力を伝える）\n・エンジン → クラッチ → 変速機 → プロペラシャフト → デフ → タイヤ\n・クラッチ：エンジンを回したまま、力を切ったりつないだりする\n・変速機：歯車で回転とトルクを変える。低いギアほど力が大きい\n・プロペラシャフト：変速機から後ろのデフへ力を送る長い軸\n・デフ：カーブで左右のタイヤの回転に差を作る', summary: true }
];

const PATH = ['エンジン', 'クラッチ', '変速機', 'プロペラシャフト', 'デフ', 'タイヤ'];
function order() {
  const i = Math.random() * (PATH.length - 1) | 0;
  return quiz('order', '力の伝わり方', `エンジンが前で後輪を回す車で、力は「${PATH[i]}」の次にどこへ伝わる？`, PATH[i + 1], shuffle(PATH.filter((_, k) => k !== i + 1 && k !== i)).slice(0, 3), `エンジン → クラッチ → 変速機 → プロペラシャフト → デフ → タイヤ。${PATH[i]}の次は${PATH[i + 1]}です。`);
}
function ratio() {
  const r = pick([2, 3, 4, 5]), rpm = pick([600, 1200, 1500, 1800, 2400].filter(x => x % r === 0)), kind = pick(['rpm', 'torque']);
  if (kind === 'rpm') { const out = rpm / r; return quiz('ratio', '変速と回転', `エンジンが1分間に${rpm}回転しています。変速機で回転を${r}分の1にすると、出ていく軸は1分間に何回転？（例の数）`, out + '回転', [...new Set([rpm * r, rpm, rpm - r, out * 2].filter(x => x !== out))].slice(0, 3).map(x => x + '回転'), `${r}分の1にするので、${rpm}÷${r}＝${out}回転。`); }
  const T = pick([200, 300, 500]), out = T * r;
  return quiz('ratio', '変速とトルク', `${T}N・mのトルクを、変速機で回転を${r}分の1にして伝えます。むだになる力がないとすると、出ていく軸のトルクは？（例の数）`, out + 'N・m', [...new Set([T / r, T, T + r, out * 2].filter(x => x !== out))].slice(0, 3).map(x => fmt(x) + 'N・m'), `回転を${r}分の1にすると、トルクは${r}倍。${T}×${r}＝${out}N・m。`);
}
function diff() {
  const [inner, outer] = pick([[0.5, 1.5], [0.8, 1.2], [0.6, 1.4], [0.7, 1.3], [0.9, 1.1]]), side = pick(['右', '左']), ask = pick(['outer', 'avg']);
  if (ask === 'outer') return quiz('diff', 'デフの回転', `デフが1回転する間に、${side}カーブの内側のタイヤが${inner}回転しました。外側のタイヤは何回転？（ふつうのデフ）`, fmt(outer) + '回転', [...new Set([inner, 1, fmt(outer + 0.5), fmt(2 + inner)].map(String))].filter(x => x !== fmt(outer)).slice(0, 3).map(x => x + '回転'), `左右の平均がデフの回転（1回転）と同じになります。(${inner}＋□)÷2＝1 なので、□＝${fmt(outer)}回転。`);
  return quiz('diff', 'デフの回転', `カーブで、左のタイヤが${side === '右' ? outer : inner}回転、右のタイヤが${side === '右' ? inner : outer}回転しました。デフは何回転した？（ふつうのデフ）`, '1回転', ['2回転', '0.5回転', fmt(outer) + '回転'], `左右の平均がデフの回転です。(${inner}＋${outer})÷2＝1回転。`);
}
function role() {
  const Q = [
    ['エンジンを回したまま、力を切ったりつないだりする部品は？', 'クラッチ', ['デフ', 'プロペラシャフト', 'オルタネータ'], 'クラッチをふむ（切る）と、ギアが入っていても、タイヤに力が伝わりません。'],
    ['カーブで左右のタイヤの回転に差を作る部品は？', 'デフ（デファレンシャル）', ['クラッチ', '変速機', 'ラジエータ'], '外側のタイヤの方が長い道のりを走るので、デフが回転の差を作ります。'],
    ['変速機から、後ろのデフへ力を送る長い軸は？', 'プロペラシャフト', ['クランク軸', 'コモンレール', 'ステアリング'], 'エンジンが前で後輪を回す車では、変速機とデフが離れているので、プロペラシャフトでつなぎます。'],
    ['重い荷物をのせて発進するときに向いているのは？', '低いギア（1速など）', ['いちばん高いギア', 'ギアは関係ない'], '低いギアは大きく減速するので、トルクが大きくなります。'],
    ['クラッチペダルをふむと（1速に入ったまま）？', 'エンジンは回っているが、タイヤに力が伝わらない', ['エンジンが止まる', 'タイヤが速く回る'], 'クラッチが切れて、エンジンの回転が変速機に伝わらなくなります。']
  ];
  const q = pick(Q); return quiz('role', '部品の役目', q[0], q[1], q[2], q[3]);
}
export const GENS7 = { order, ratio, diff, role };
export const PRACTICE7 = ['role', 'order', 'ratio', 'diff', 'role', 'ratio', 'diff', 'order'];
export const TEST7 = ['order', 'ratio', 'diff', 'role', 'role'];
