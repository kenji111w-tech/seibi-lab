// 警告灯・表示灯の図鑑。絵は自分で描いた簡単な形（本物の表示とは形や色がちがうことがある）。
// 書く中身は docs/FACTS.md の出典の範囲だけ。車ごとにちがう所は「その車の取扱説明書で」。
// icon は 48×48 の中に描く SVG の中身
export const LAMPS = [
  { id: 'water', name: '高水温警告灯', color: 'red', ch: 4,
    icon: '<path d="M24 8v20" stroke-width="4"/><circle cx="24" cy="31" r="6"/><path d="M28 12h6M28 18h6M28 24h6" stroke-width="3"/><path d="M8 40c4-3 8 3 12 0s8 3 12 0 8 3 12 0" stroke-width="3" fill="none"/>',
    means: 'エンジン冷却水の温度が高すぎる（オーバーヒートのおそれ）。',
    action: ['ただちに安全な場所に止める', '蒸気が出ていたら、出なくなるまでエンジンのおおいを開けない', 'エンジンやラジエータが熱いうちは、冷却水のキャップを開けない', '十分に冷えてから、冷却水の量ともれを見る'],
    where: '冷却水が少ない・もれている（ラジエータ・ホースなど）、ファンなど、冷やすしくみ。',
    manual: '「警告灯がついたときは」と「オーバーヒートしたときは」',
    src: 'トヨタ公開取扱説明書（警告灯がついたときは／オーバーヒートしたときは）' },
  { id: 'oil', name: '油圧警告灯', color: 'red', ch: 4,
    icon: '<path d="M6 22h20l12-6 4 3-12 13H6z" stroke-width="3" fill="none"/><path d="M14 22v-5h6v5" stroke-width="3" fill="none"/><path d="M42 33c0 3-2 5-2 5s-2-2-2-5 2-6 2-6 2 3 2 6z"/>',
    means: 'エンジンオイルの圧力が下がった。油圧が低いままエンジンを回すと、エンジンがこわれるおそれ。',
    action: ['ただちに安全な場所に止める', '油圧が低いままエンジンを回さない（エンジンを止める）', '販売店や整備工場に連絡する（オイルの量の見方は、その車の取扱説明書で）'],
    where: 'エンジンオイルの圧力が下がっている。オイルが少ない、オイルを回すしくみの異常など。',
    manual: '「警告灯がついたときは」と「エンジンオイル」',
    src: 'トヨタ・ホンダ公開取扱説明書（油圧警告灯）' },
  { id: 'charge', name: '充電警告灯', color: 'red', ch: 6,
    icon: '<rect x="8" y="16" width="32" height="22" rx="3" stroke-width="3" fill="none"/><path d="M14 16v-4h6v4M28 16v-4h6v4" stroke-width="3" fill="none"/><path d="M14 27h6M28 27h6M31 24v6" stroke-width="3"/>',
    means: '充電のしくみ（充電系統）の異常。',
    action: ['ただちに安全な場所に止める', '整備工場や販売店に連絡する'],
    where: 'オルタネータ（発電機）など、充電のしくみ。',
    manual: '「警告灯がついたときは」',
    src: 'トヨタ公開取扱説明書（充電警告灯）' },
  { id: 'fwater', name: '燃料フィルタの水の警告', color: 'amber', ch: 3,
    icon: '<rect x="14" y="8" width="20" height="32" rx="5" stroke-width="3" fill="none"/><path d="M24 26c-4 5-5 7-5 9a5 5 0 0 0 10 0c0-2-1-4-5-9z"/>',
    means: '燃料フィルタの底に、水がたまった。',
    action: ['燃料フィルタの水を抜く（やり方はその車の取扱説明書で。自分でできないときは整備工場へ）', '水を抜いたあとはエア抜き', '抜いた水には燃料がまざるので、火を近づけず、よくふき取る'],
    where: '燃料フィルタにたまった水。そのままだと、燃料系の部品がこわれるおそれ。',
    manual: '「燃料フィルタ」（水抜き・エア抜き）',
    src: 'Kia 公開取扱説明書（Fuel filter for diesel）' },
  { id: 'dpfb', name: 'DPFのランプ（点滅）', color: 'amber', ch: 5, blink: true,
    icon: '<rect x="6" y="14" width="36" height="20" rx="4" stroke-width="3" fill="none"/><circle cx="14" cy="24" r="2.5"/><circle cx="22" cy="20" r="2.5"/><circle cx="22" cy="28" r="2.5"/><circle cx="30" cy="24" r="2.5"/><circle cx="36" cy="20" r="2"/>',
    means: 'DPFにすすがたまり、自動再生がすまなかった。手動再生が必要。',
    action: ['手動再生をする（やり方は取扱説明書で）', 'すぐにするか、一定時間内でよいかは、取扱説明書で確かめる'],
    where: 'DPF（すすがたまっている）。走り方によっては（低速で走る・エンジンの停止をくり返すなど）、自動再生がすまないことがある。',
    manual: '「DPF」「手動再生」（名前はメーカーでちがう）',
    src: '国交省・メーカー4社・全ト協のちらし' },
  { id: 'dpfs', name: 'DPFのランプ（点灯）', color: 'amber', ch: 5,
    icon: '<rect x="6" y="14" width="36" height="20" rx="4" stroke-width="3" fill="none"/><circle cx="14" cy="24" r="2.5"/><circle cx="22" cy="20" r="2.5"/><circle cx="22" cy="28" r="2.5"/><circle cx="30" cy="24" r="2.5"/><circle cx="36" cy="20" r="2"/><path d="M24 4v6M24 38v6" stroke-width="3"/>',
    means: 'ただちに整備工場に連絡する状態。表示されたまま使うと、大きく力が落ちたり、エンジンが自動で止まったりする。',
    action: ['ただちに整備工場に連絡する'],
    where: 'DPFなどの後処理装置。整備工場で調べてもらう。',
    manual: '「DPF」「警告灯」',
    src: '国交省・メーカー4社・全ト協のちらし' },
  { id: 'ulow', name: '尿素水の残量の警告', color: 'amber', ch: 5,
    icon: '<path d="M24 8c-7 10-10 15-10 20a10 10 0 0 0 20 0c0-5-3-10-10-20z" stroke-width="3" fill="none"/><path d="M17 30h14" stroke-width="3"/>',
    means: '尿素水が少なくなった。空になると走れない（再始動もできなくなるおそれ）。',
    action: ['早めに、メーカー指定の尿素水を補給する'],
    where: '尿素水タンク（残りが少ない）。',
    manual: '「尿素水」「尿素SCR」',
    src: '国交省・メーカー4社・全ト協のちらし' },
  { id: 'usys', name: '尿素水の添加システムの警告', color: 'amber', ch: 5,
    icon: '<path d="M24 8c-7 10-10 15-10 20a10 10 0 0 0 20 0c0-5-3-10-10-20z" stroke-width="3" fill="none"/><path d="M24 22v8M24 34v2" stroke-width="3"/>',
    means: '尿素水をふきこむしくみ（添加システム）の異常。',
    action: ['整備工場に連絡する'],
    where: '尿素水をふきこむしくみ。',
    manual: '「尿素SCR」「警告灯」',
    src: '国交省・メーカー4社・全ト協のちらし' },
  { id: 'uq', name: '尿素水の品質の警告', color: 'amber', ch: 5,
    icon: '<path d="M24 8c-7 10-10 15-10 20a10 10 0 0 0 20 0c0-5-3-10-10-20z" stroke-width="3" fill="none"/><path d="M19 24l10 10M29 24L19 34" stroke-width="3"/>',
    means: '指定外の液を入れた。そのままだと、装置の故障や走行不能のおそれ。',
    action: ['取扱説明書を確認する', '尿素水は必ずメーカー指定のものを使う'],
    where: '尿素水タンクに入れた液（指定外の液）。',
    manual: '「尿素水」',
    src: '国交省・メーカー4社・全ト協のちらし' },
  { id: 'air', name: 'エア圧低下の警告', color: 'red', ch: 8,
    icon: '<rect x="8" y="14" width="26" height="18" rx="9" stroke-width="3" fill="none"/><path d="M14 23h14" stroke-width="3"/><path d="M40 12v18M35 25l5 6 5-6" stroke-width="3" fill="none"/><path d="M8 40h32" stroke-width="3"/>',
    means: 'ブレーキに使うエア・タンクの空気圧が下がった（エアメーターの針が赤いゾーンに下がり、警報ブザーが鳴る）。ブレーキの効きが悪くなるおそれ。',
    action: ['走っているときは、安全な場所に止める', '発進前なら、空気圧が圧力計の範囲に上がるまで発進しない', 'ブレーキのペダルを何度もふみ直す（バタ踏み）をしない。空気を使って、さらに圧が下がる', '整備管理者や整備工場に連絡する'],
    where: 'エア漏れ（エア・タンクや配管の接続部など）、コンプレッサやエアドライヤーの故障。バタ踏みで空気を使いすぎたときにも下がる。',
    manual: '「警告灯・警報がついたときは」と「エアブレーキ」',
    src: '国土交通省と大型車メーカー4社の注意喚起（エアブレーキ車のバタ踏み）、国土交通省のリコール届出資料（エア圧力低下の警告）' },
  { id: 'engine', name: 'エンジン警告灯', color: 'amber', ch: 15,
    icon: '<path d="M10 18h6v-4h12v4h6l4 5h4v12h-4l-4 5H16l-6-6v-4H6v-8h4z" stroke-width="3" fill="none"/><path d="M20 14v-4h8" stroke-width="3" fill="none"/>',
    means: 'エンジンの電子制御のしくみ（電子制御システム）などの異常。',
    action: ['ただちに販売店や整備工場で点検を受ける（くわしくは、その車の取扱説明書で）'],
    where: 'エンジンの電子制御のしくみ、電子制御スロットル、変速機の電子制御のしくみなど（車によってちがう）。整備工場でスキャンツールをつないで、記録された故障コードを読んで調べる。',
    manual: '「警告灯がついたときは」と「エンジン警告灯」',
    src: 'トヨタ公開取扱説明書（警告灯がついたときは。乗用車の例）、国土交通省（OBD点検）' },
  { id: 'abs', name: 'ABS警告灯', color: 'amber', ch: 15,
    icon: '<circle cx="24" cy="24" r="15" stroke-width="3" fill="none"/><path d="M6 12c-4 7-4 17 0 24M42 12c4 7 4 17 0 24" stroke-width="3" fill="none"/><text x="24" y="29" text-anchor="middle" font-size="12" font-weight="700" stroke="none">ABS</text>',
    means: 'ABS（急ブレーキのときに車輪がロックするのを防ぐしくみ）の異常。ふつうのブレーキは使えるが、ABSがはたらかないおそれ。エンジンをかけた直後に数秒点いて消えるのは、ふつう。',
    action: ['ただちに点検を受ける（整備管理者や整備工場に連絡）'],
    where: 'ABSのしくみ（電子制御装置）の異常。整備工場でスキャンツールをつなぎ、記録された故障コードを読んで調べる。',
    manual: '「警告灯がついたときは」と「ABS」',
    src: 'ホンダ公開取扱説明書（ABS警告灯。乗用車の例）、国土交通省（OBD検査・OBD点検）' }
];
export const lampSvg = (L, size = 48) => `<svg viewBox="0 0 48 48" width="${size}" height="${size}" class="lamp-ic ${L.color}${L.blink ? ' blink' : ''}" aria-hidden="true">${L.icon}</svg>`;

// 練習：絵を見て意味を答える／点いたらどうする
const pick = (a) => a[Math.random() * a.length | 0];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function lampQuiz() {
  const L = pick(LAMPS), kind = pick(['name', 'action']);
  if (kind === 'name') {
    const ws = shuffle(LAMPS.filter(x => x.id !== L.id && x.name.split('（')[0] !== L.name.split('（')[0]).map(x => x.name)).slice(0, 3);
    const list = shuffle([L.name, ...ws]);
    return { kind: 'quiz', title: 'この警告灯は？', text: `この絵の警告灯の名前は？（絵は例。本物の形はメーカーでちがうことがある）${L.blink ? '（点滅している）' : ''}`, lamp: L.id, choices: list, answer: list.indexOf(L.name), explain: `${L.name}：${L.means}` };
  }
  // まちがいの選択肢は、はっきりまちがっているものだけ（ほかの警告灯の対処は、場合によっては正しいこともあるので使わない）
  const right = L.action[0], ws = shuffle(['気にせずそのまま走り続ける', 'エンジンの回転を上げて走る', '警告灯の電球をはずす', 'タイヤの空気を抜く']).slice(0, 3);
  const list = shuffle([right, ...ws]);
  return { kind: 'quiz', title: '点いたらどうする？', text: `「${L.name}」が点いた。まずすることは？`, choices: list, answer: list.indexOf(right), explain: `${L.name}：${L.action.join('。')}。` };
}
