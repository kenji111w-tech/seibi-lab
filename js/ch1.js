// 第1章 力と回転（てこ・トルク・歯車）：見てさわる と 練習問題
// 数は例。実際の車の締め付けトルクなどではない（それは第9章で、公式の資料を確かめてから）。
const pick = (a) => a[Math.random() * a.length | 0];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = (x) => (Math.round(x * 100) / 100).toString();
// 正解1つと、ちがう答え（重ならないもの）から、4つの選択肢を作る
function choices4(ans, wrongs, unit) {
  const seen = new Set([fmt(ans)]), w = [];
  for (const x of wrongs) { if (!(x > 0) || !isFinite(x)) continue; const k = fmt(x); if (seen.has(k)) continue; seen.add(k); w.push(x); if (w.length === 3) break; }
  let m = 2; while (w.length < 3) { const x = ans * m; const k = fmt(x); if (!seen.has(k)) { seen.add(k); w.push(x); } m += 1; }
  const list = shuffle([ans, ...w]);
  return { choices: list.map(x => fmt(x) + unit), answer: list.indexOf(ans) };
}

export const LESSON1 = [
  { text: '【てこ】は、棒と【支点】で、小さな力で重い物を動かす仕組みです。右の丸（1〜5）をタップして、押す場所を支点から遠くしてみよう。',
    toy: 'lever', opt: { load: 300, a: 2, b0: 1 }, goal: (s) => s.b === 5,
    done: '支点から遠い所を押すほど、小さな力ですみます。「力×支点からの長さ」が左右で同じになると、つり合います。' },
  { text: 'ナットを回す力の大きさを【トルク】といいます。トルク＝力×長さ。長いレンチを選ぶと、いる力はどうなるかな。',
    toy: 'wrench', opt: { torque: 100, lens: [0.2, 0.4, 0.5] }, goal: (s) => s.L === 0.5,
    done: '同じトルクでも、長いレンチなら小さな力ですみます。逆に、長いレンチで強く押すと、締めすぎになることがあります。だから整備では、決まったトルクで締める道具（トルクレンチ）を使います。' },
  { text: '【歯車】は、かみ合って回転を伝えます。左の「回す歯車」を指で回すか、「↻ 1回転させる」を押してみよう。回される歯車は、どちら向きに、何回転するかな。',
    toy: 'gear', opt: { teeth: [12, 24] }, goal: (s) => Math.abs(s.turns) >= 0.99,
    done: '歯12枚が1回転すると、歯24枚は半分（0.5回転）だけ、逆の向きに回りました。歯の数が2倍なら、回る速さは半分です。' },
  { text: '回される歯車の歯の数を変えてみよう。歯の数が多いほど、ゆっくり回ります。そのかわり、回す力（トルク）は大きくなります。これを【減速】といいます。36枚を選んで、1回転させてみよう。',
    toy: 'gear', opt: { teeth: [12, 24], choose: [12, 18, 24, 36] }, goal: (s) => s.ns[1] === 36 && Math.abs(s.turns) >= 0.99,
    done: '歯12枚→36枚で、速さは3分の1、トルクは3倍（むだになる力をのぞけば）。トラックの変速機やデフも、この仕組みで、重い荷物を動かす大きなトルクを作っています。' },
  { text: '歯車を3つ並べると、どうなるかな。1回転させて、いちばん右の歯車の向きを見よう。',
    toy: 'gear', opt: { teeth: [12, 18, 24] }, goal: (s) => Math.abs(s.turns) >= 0.99,
    done: 'かみ合うたびに向きが逆になるので、3つ目は1つ目と同じ向きです。あいだの歯車の歯の数は、速さには関係しません（12枚→24枚と同じ0.5回転）。' },
  { text: 'まとめ（力と回転）\n・てこ：力×支点からの長さ が左右で同じだとつり合う\n・トルク＝力×長さ（単位は N・m）\n・かみ合う歯車は逆向きに回る\n・回る速さは歯の数に反比例。歯が2倍なら速さは半分\n・遅くした分、トルクは大きくなる（減速）', summary: true }
];

// ---------- 練習問題 ----------
function lever() {
  // 答えが割り切れる数になる組み合わせだけを使う（0.67のような、まるめた答えを出さない）
  let load, a, b;
  do { load = pick([100, 200, 300, 400, 600]); a = pick([1, 2, 3]); b = pick([2, 3, 4, 5, 6].filter(x => x !== a)); } while ((load * a) % b);
  const F = load * a / b;
  return { kind: 'quiz', topic: 'lever', title: 'てこのつり合い', text: `支点から${a}mの所に${load}Nのおもりがあります。反対側の、支点から${b}mの所を押して、つり合わせるには何Nの力がいる？`,
    ...choices4(F, [load * b / a, load, load * a, F * 2, load / b], 'N'),
    explain: `力×支点からの長さ が左右で同じならつり合います。${load}×${a}＝□×${b} なので、□＝${load * a}÷${b}＝${fmt(F)}N。` };
}
function torque() {
  const kind = pick(['T', 'F']);
  if (kind === 'T') {
    const F = pick([50, 100, 150, 200, 250]), L = pick([0.2, 0.3, 0.4, 0.5]), T = F * L;
    return { kind: 'quiz', topic: 'torque', title: 'トルクを求める', text: `長さ${L}mのレンチの先を、${F}Nの力で押しました。ナットにかかるトルクは？`,
      ...choices4(T, [F / L, F + L, T * 10, T / 10], 'N・m'), explain: `トルク＝力×長さ＝${F}×${L}＝${fmt(T)}N・m。` };
  }
  const T = pick([40, 60, 80, 100, 120]), L = pick([0.2, 0.4, 0.5]), F = T / L;
  return { kind: 'quiz', topic: 'torque', title: 'いる力を求める', text: `${T}N・mのトルクで締めたい。長さ${L}mのレンチなら、先を何Nの力で押せばよい？`,
    ...choices4(F, [T * L, T, F * 2, F / 2], 'N'), explain: `トルク＝力×長さ なので、力＝トルク÷長さ＝${T}÷${L}＝${fmt(F)}N。` };
}
function speed() {
  let n1, n2, k;
  do { [n1, n2] = pick([[12, 24], [12, 36], [18, 36], [24, 12], [36, 12], [20, 30], [30, 20], [15, 45]]); k = pick([1, 2, 3, 4, 6]); } while ((k * n1 * 4) % n2); // 答えは0.25回転きざみ
  const r = k * n1 / n2;
  return { kind: 'quiz', topic: 'speed', title: '歯車の回転', text: `歯${n1}枚の歯車を${k}回転させると、かみ合っている歯${n2}枚の歯車は何回転する？`, fig: { teeth: [n1, n2] },
    ...choices4(r, [k * n2 / n1, k, k * n1, r * 2], '回転'), explain: `回る速さは歯の数に反比例します。${k}×${n1}÷${n2}＝${fmt(r)}回転。歯の数が${n2 > n1 ? '多い' : '少ない'}ので、${n2 > n1 ? 'ゆっくり' : '速く'}回ります。` };
}
function direction() {
  const m = pick([2, 3, 4]), ns = shuffle([12, 18, 24, 15, 20]).slice(0, m), same = (m - 1) % 2 === 0;
  const first = pick(['時計回り', '反時計回り']), other = first === '時計回り' ? '反時計回り' : '時計回り';
  const ans = same ? first : other, list = shuffle([first, other]);
  return { kind: 'quiz', topic: 'dir', title: '歯車の向き', text: `歯車が${m}つ、1列にかみ合っています。いちばん左を${first}に回すと、いちばん右は？`, fig: { teeth: ns },
    choices: list, answer: list.indexOf(ans),
    explain: `かみ合うたびに向きが逆になります。かみ合う所は${m - 1}か所なので、${same ? '偶数回逆になって、もとと同じ向き' : '奇数回逆になって、反対の向き'}（${ans}）。歯の数は向きに関係しません。` };
}
function gtorque() {
  const [n1, n2] = pick([[12, 24], [12, 36], [10, 40], [15, 45], [20, 60]]), T = pick([10, 20, 30, 50]);
  const out = T * n2 / n1;
  return { kind: 'quiz', topic: 'gtorque', title: '減速とトルク', text: `歯${n1}枚の歯車を${T}N・mのトルクで回し、歯${n2}枚の歯車へ伝えます。むだになる力がないとすると、歯${n2}枚の歯車のトルクは？`, fig: { teeth: [n1, n2] },
    ...choices4(out, [T * n1 / n2, T, T + n2 - n1, out * 2], 'N・m'), explain: `歯${n2}枚の方は、速さが${n1}/${n2}になるかわりに、トルクは${n2}/${n1}倍。${T}×${n2}÷${n1}＝${fmt(out)}N・m。` };
}
function concept() {
  const Q = [
    ['同じトルクでナットを締めるとき、長いレンチを使うと？', ['小さな力ですむ', '大きな力がいる', '力は変わらない'], 0, 'トルク＝力×長さ。長さが2倍なら、力は半分ですみます。'],
    ['かみ合う2つの歯車の、回る向きは？', ['逆向き', '同じ向き', '歯の数で変わる'], 0, 'かみ合う所で歯が押し合うので、向きは逆になります。'],
    ['歯の少ない歯車で、歯の多い歯車を回すと？', ['ゆっくり回り、トルクは大きくなる', '速く回り、トルクも大きくなる', 'ゆっくり回り、トルクも小さくなる'], 0, '速さを落とした分、トルクが大きくなります（減速）。重い物を動かすときに使う仕組みです。'],
    ['トルクの単位は？', ['N・m', 'N', 'm/s'], 0, 'トルク＝力（N）×長さ（m）なので、N・m（ニュートンメートル）です。'],
    ['てこで、小さな力で重い物を動かすには、押す場所をどうする？', ['支点から遠くする', '支点に近くする', '支点の真上にする'], 0, '力×支点からの長さ が同じならつり合うので、長さを大きくすれば力は小さくてすみます。']
  ];
  const q = pick(Q), list = shuffle(q[1].map((t, i) => [t, i]));
  return { kind: 'quiz', topic: 'concept', title: 'しくみの確認', text: q[0], choices: list.map(x => x[0]), answer: list.findIndex(x => x[1] === q[2]), explain: q[3] };
}
export const GENS1 = { lever, torque, speed, direction, gtorque, concept };
export const TOPIC1 = { lever: 'てこ', torque: 'トルク', speed: '歯車の回転', direction: '歯車の向き', gtorque: '減速とトルク', concept: 'しくみ' };
export const PRACTICE1 = ['concept', 'lever', 'torque', 'speed', 'direction', 'gtorque', 'torque', 'speed', 'lever', 'gtorque'];
export const TEST1 = ['lever', 'torque', 'speed', 'direction', 'gtorque'];
