// 第10章 トラック1台：見てさわる と 練習問題（これまでの章のまとめ）
import { TPARTS } from './truck.js?v=2026.12.11-104';
const LEARNED = TPARTS.filter(p => p.ch <= 10); // 第10章までに学んだ装置だけで問題を作る（かじ取り・ばねは第12章）
const pick = (a) => a[Math.random() * a.length | 0];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const quiz = (topic, title, text, right, wrongs, explain) => { const list = shuffle([right, ...wrongs]); return { kind: 'quiz', topic, title, text, choices: list, answer: list.indexOf(right), explain }; };

export const LESSON10 = [
  { text: 'これまでの章で学んだ装置が、トラック1台のどこにあるかを見よう。装置をタップして、8つ以上見てみよう（このあと第12章で学ぶ、かじ取り装置とばねも入っています）。',
    toy: 'truck', goal: (s) => s.seen >= 8,
    done: 'エンジンの力は 変速機 → プロペラシャフト → デフ → 後輪 と後ろへ流れます。燃料・空気・電気・冷却水も、それぞれの通り道でつながっています。' },
  { text: 'こんどは、名前を聞かれた装置をタップしよう。5問正解でクリア。',
    toy: 'truck', opt: { mode: 'find' }, goal: (s) => s.right >= 5,
    done: '場所がわかると、点検や故障さがしのときに、どこを見ればよいかがわかります（場所は車によってちがうので、本物は取扱説明書の図で確かめます）。' },
  { text: 'まとめ（トラック1台の通り道）\n・力：エンジン → クラッチ → 変速機 → プロペラシャフト → デフ → 後輪\n・燃料：タンク → フィルタ → サプライポンプ → コモンレール → インジェクタ（順番は一例）\n・空気：ターボで押しこむ → エンジン。排気はターボを回してから → 後処理装置（DPF・尿素SCR）→ 外へ\n・冷却：ウォーターポンプ → エンジン → サーモスタット → ラジエータ\n・電気：バッテリー（12V×2の直列で24V）← オルタネータで充電、スタータでエンジンをかける\n・ブレーキ：コンプレッサ → エア・タンク → ブレーキ・バルブ → ブレーキ・チャンバ', summary: true }
];

function role() {
  const P = pick(LEARNED), ws = shuffle(LEARNED.filter(x => x.id !== P.id)).slice(0, 3).map(x => x.name);
  return quiz('role', '装置の名前', `「${P.role.split('。')[0]}。」──この役目の装置は？`, P.name, ws, `${P.name}：${P.role}（くわしくは第${P.ch}章）`);
}
const FLOWS = [
  ['力', ['エンジン', 'クラッチ', '変速機', 'プロペラシャフト', 'デフ', '後輪']],
  ['燃料', ['燃料タンク', '燃料フィルタ', 'サプライポンプ', 'コモンレール', 'インジェクタ']],
  ['ブレーキの空気', ['コンプレッサ', 'エア・タンク', 'ブレーキ・バルブ', 'ブレーキ・チャンバ']]
];
function flow() {
  // 燃料は、フィルタやポンプの順番が車でちがうことがあるので（FACTS 第3章）、サプライポンプから先だけを聞く
  const [name, path] = pick(FLOWS), i = name === '燃料' ? 2 + (Math.random() * 2 | 0) : Math.random() * (path.length - 1) | 0;
  const others = FLOWS.flatMap(f => f[1]).filter(x => x !== path[i + 1] && x !== path[i]);
  return quiz('flow', '通り道', `${name}の通り道で、「${path[i]}」の次は？`, path[i + 1], shuffle([...new Set(others)]).slice(0, 3), `${name}：${path.join(' → ')}` + (name === '燃料' ? '（フィルタやポンプの数・順番は、車によって少しちがいます）' : ''));
}
function lampLink() {
  const Q = [
    ['高水温警告灯が点いたとき、関係がいちばん深い装置は？', 'ラジエータ（冷却のしくみ）', ['燃料フィルタ', 'デフ'], '冷却水の温度が高すぎる印。冷却水の量やもれ、ラジエータなど冷やすしくみを見ます。'],
    ['充電警告灯が点いたとき、関係がいちばん深い装置は？', 'オルタネータ（充電のしくみ）', ['プロペラシャフト', 'エア・タンク'], '充電のしくみの異常です。'],
    ['燃料フィルタの水の警告が点いたとき、見る所は？', '燃料フィルタ（水抜き）', ['デフ', 'ラジエータ'], 'フィルタの底にたまった水を抜きます。やり方は取扱説明書で。'],
    ['燃料残量警告灯が点いたとき、見る所は？', '燃料タンク（残りの量）', ['デフ', 'ラジエータ'], '燃料の残りが少なくなった印です。燃料を補給します（点く量は車ごとにちがいます）。'],
    ['エア圧低下の警告が出たとき、関係がいちばん深い装置は？', 'エア・タンク（エアブレーキの空気）', ['燃料フィルタ', 'オルタネータ'], 'ブレーキに使うエア・タンクの空気圧が下がった印です。走っているときは安全な場所に止め、整備管理者や整備工場に連絡します。'],
    ['DPFのランプが点滅したとき、関係する装置は？', '後処理装置（DPF）', ['バッテリー', '変速機'], 'すすがたまって、自動再生がすまなかった印です。手動再生をします。']
  ];
  const q = pick(Q); return quiz('lamp', '警告灯と装置', q[0], q[1], q[2], q[3]);
}
export const GENS10 = { role, flow, lamp: lampLink };
export const PRACTICE10 = ['role', 'flow', 'lamp', 'role', 'flow', 'role', 'lamp'];
export const TEST10 = ['role', 'flow', 'lamp', 'role', 'flow'];
