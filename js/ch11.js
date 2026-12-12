// 第11章 日常点検と故障さがし（国土交通省の日常点検表〈大型車の例〉の項目。docs/FACTS.md 第11章）
const pick = (a) => a[Math.random() * a.length | 0];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const quiz = (topic, title, text, right, wrongs, explain) => { const list = shuffle([right, ...wrongs]); return { kind: 'quiz', topic, title, text, choices: list, answer: list.indexOf(right), explain }; };

// 日常点検の場面：場所・項目・よい状態・よくない状態（どれも確かめた範囲。数値は使わない）
export const CHECKS = [
  { area: 'エンジンルーム', item: '冷却水の量', ok: 'リザーバータンクの液が、上限と下限のあいだにある', ng: 'リザーバータンクの液が、下限より少ない', fix: 'エンジンが十分に冷えてから補給する。もれがないかも見る（第4章）。' },
  { area: 'エンジンルーム', item: 'エンジン・オイルの量', ok: 'オイルの量が決められた範囲にある', ng: 'オイルの量が決められた範囲より少ない', fix: 'オイルを補給する。補給のしかたやオイルの種類は、その車の取扱説明書を見る（第4章）。' },
  { area: 'エンジンルーム', item: 'バッテリ液の量', ok: 'どの槽の液も、UPPER と LOWER のあいだにある', ng: '1つの槽の液が、LOWER より少ない', fix: '整備管理者や整備工場に相談する（第16章）。' },
  { area: '運転席', item: '空気圧力の上がり具合', ok: 'エンジンをかけると、空気圧力がふつうに上がり、圧力計の範囲に入る', ng: 'エンジンをかけても、空気圧力の上がり方が極端に遅い', fix: 'エアブレーキの空気の系統の異常のおそれ。整備管理者や整備工場に知らせる（第8章）。' },
  { area: '運転席', item: 'エア・タンクの凝水', ok: 'ドレン・コックを開いても、水が出ない', ng: 'ドレン・コックを開くと、水がたくさん出る', fix: '水を抜く。毎回たくさん出るときは、整備工場に相談する（第8章）。' },
  { area: '運転席', item: '駐車ブレーキ（空気式）', ok: '規定の空気圧で、レバーを駐車の位置まで引くと固定され、空気の出る音がする', ng: 'レバーを駐車の位置まで引いても、固定されない', fix: '駐車ブレーキの異常のおそれ。整備工場に知らせる（第8章）。' },
  { area: '車の周り', item: 'ブレーキ・バルブからの排気音', ok: 'ペダルをふんで離すと、ふつうに空気の出る音がする', ng: 'ペダルをふんで離しても、空気の出る音がおかしい', fix: 'ブレーキの空気の系統の異常のおそれ。整備工場に知らせる（第8章）。' },
  { area: '車の周り', item: 'ディスク・ホイールの取付', ok: 'ナットのマーキングがずれていない。さび汁もない', ng: 'ボルトのまわりに、さび汁が出ている', fix: 'ナットのゆるみやボルトのいたみのサイン。そのまま走らず、整備管理者や整備工場に知らせる（第9章）。' },
  { area: '車の周り', item: 'タイヤ', ok: '空気圧がよく、亀裂・損傷・異状な摩耗がない', ng: 'タイヤの横に亀裂（ひび割れ）がある', fix: 'タイヤの交換などが必要なことがある。整備管理者や整備工場に知らせる（第9章）。' },
  { area: '車の周り', item: '灯火装置・方向指示器', ok: 'すべて、ふつうに点灯・点滅する', ng: '方向指示器の1つが点滅しない', fix: '電球や配線など。直してから運行する（第16章）。' }
];

export const LESSON11 = [
  { text: '【日常点検】は、車を使う人（使用者）が、運転席にすわったり、エンジンルームをのぞいたり、車の周りを回ったりして行う点検です。大型のトラックやバス（事業用など）は、1日1回、運行の前に行います。下の場面で、点検の結果が「よい」か「よくない」かを見分けよう。',
    toy: 'check', goal: (s) => s.done >= 6,
    done: '「よくない」ときは、直してから運行します。自分で直せないときは、整備管理者や整備工場に知らせます。' },
  { text: '日常点検の項目（国土交通省の日常点検表〈大型車の例〉より）\n・エンジンルーム：冷却水の量、ファン・ベルトの張り具合・損傷、エンジン・オイルの量、バッテリ液の量\n・運転席：ブレーキの踏みしろと効き、ブレーキ液の量、空気圧力、駐車ブレーキの引きしろ、ウォッシャ液の量と噴射、ワイパーのふき取り、エンジンのかかり具合・異音、低速と加速の状態、エア・タンクの凝水\n・車の周り：灯火装置・方向指示器、ブレーキ・バルブからの排気音、タイヤ（空気圧・亀裂・異状な摩耗・溝の深さ）、ディスク・ホイールの取付\n（一部の項目は、走った距離や使い方から判断した、適切な時期に行えばよい）\n\n▶ くわしいやり方：灯火とバッテリ液は第16章、運転席とエンジンルームの項目（ウォッシャ・ワイパー・ブレーキ液・ペダルなど）は第17章', summary: true },
  { text: '走っているときに、次のような「いつもとちがう」ことに気づいたら、速やかに止めて、異常がないかを確かめます（国土交通省などの資料より）。\n・いつもより加速しづらい\n・ブレーキが効きづらい\n・ハンドルが異常にふるえる・取られる\n・聞き慣れない音\n・ゴムや樹脂が焼けたような臭い\n・白い煙や黒い煙\n・電気の機器がおかしい、ヒューズが切れる\n・警告灯が点く、警報ブザーが鳴る\n困っていることから調べる「🔍 症状からさがす」も使おう。', summary: true },
  { text: 'まとめ（日常点検と故障さがし）\n・日常点検は、運行の前に（大型の事業用などは1日1回）\n・エンジンルーム・運転席・車の周りを、もれなく\n・「よくない」ときは、直してから運行する\n・走っていて「いつもとちがう」ときは、速やかに止めて確かめる\n・警告灯は「警告灯の図鑑」で、意味と対処を確かめる', summary: true }
];

// 症状からさがす：ことば → 行き先（警告灯の図鑑 lamp / 章 ch）。確かめた範囲だけ
export const SYMPTOMS = [
  { s: '水温計がいつもより高い／高水温警告灯が点いた', words: ['水温', 'オーバーヒート', '熱い', '蒸気', '湯気', 'エンジン', '高温', 'あつい'], lamp: 'water', do: 'ただちに安全な場所に止める。熱いうちに冷却水のキャップを開けない。' },
  { s: '油圧警告灯が点いた', words: ['油圧', 'オイル', '油'], lamp: 'oil', do: 'ただちに安全な場所に止めて、販売店や整備工場に連絡する（油圧が低いままエンジンを回さない）。' },
  { s: '充電警告灯（バッテリーの絵）が点いた', words: ['充電', 'バッテリー', '電気', '発電'], lamp: 'charge', do: 'ただちに安全な場所に止めて、連絡する。' },
  { s: '燃料フィルタの水の警告が点いた', words: ['燃料', 'フィルタ', '水', '軽油'], lamp: 'fwater', do: '燃料フィルタの水を抜く（自分でできないときは整備工場へ）。' },
  { s: 'DPFのランプが点滅している', words: ['DPF', '点滅', 'すす', '再生'], lamp: 'dpfb', do: '安全な所に止めて、手動再生をする（取扱説明書で）。' },
  { s: 'DPFのランプが点灯したまま', words: ['DPF', '点灯', 'すす', '力が出ない'], lamp: 'dpfs', do: 'ただちに整備工場に連絡する。' },
  { s: '尿素水の警告が点いた', words: ['尿素', 'アドブルー', 'SCR', '尿素水'], lamp: 'ulow', do: '残量・添加システム・品質のどれかを、図鑑で確かめる。' },
  { s: '長い下り坂で、ブレーキのききが悪くなった', words: ['ブレーキ', 'きかない', '効かない', '下り坂', 'フェード'], ch: 8, do: '安全な場所に止める。長い下り坂では、補助ブレーキ（排気ブレーキなど）を使う。' },
  { s: 'エンジンをかけても、空気圧力がなかなか上がらない／エア圧低下の警報が鳴った', words: ['空気圧', 'エア', '上がらない', 'ブレーキ', 'ブザー', '警報'], lamp: 'air', ch: 8, do: 'エアブレーキの空気の系統の異常のおそれ。整備管理者や整備工場に知らせる。' },
  { s: 'ホイールのボルトのまわりに、さび汁が出ている／ナットの線がずれている', words: ['ナット', 'ホイール', 'さび', 'タイヤ', 'ボルト', 'ゆるみ'], ch: 9, do: 'そのまま走らず、整備管理者や整備工場に知らせる。' },
  { s: '走っていて、聞き慣れない音・焼けた臭い・白い煙や黒い煙', words: ['音', '臭い', 'におい', '煙', '白煙', '黒煙'], ch: 11, do: '速やかに安全な場所に止めて、異常がないかを確かめる。' },
  { s: 'ウォッシャの液が出ない／ワイパーのあとにすじ（拭き残し）が残る', words: ['ウォッシャ', 'ワイパー', 'ノズル', '拭き残し', 'ふきのこし', 'すじ', '前が見えない', '窓'], ch: 17, do: 'タンクの液の量を見る。液があるのに出ないならノズルのつまり、すじが残るならワイパー・ブレードのゴムの摩耗。直してから運行する（第17章）。' },
  { s: 'ブレーキ液がリザーバ・タンクの下限より少ない', words: ['ブレーキ液', 'リザーバ', '下限', '減って', 'MIN'], ch: 17, do: '漏れているのか、パッドがすり減ったのかを確かめ、直してから運行する。下限より少ないと、ブレーキの効きに大きくひびく（第17章）。' },
  { s: '走っていて、ハンドルが異常にふるえる・取られる', words: ['ハンドル', 'ふるえ', '振動', '取られる', 'ふらつく', 'ステアリング', 'がた', '遊び', 'ぶれる', 'ゆれる'], ch: [11, 12], do: '速やかに安全な場所に止めて、異常がないかを確かめる。整備管理者や整備工場に相談する（かじ取り装置の点検は第12章）。' },
];

function check() {
  const C = pick(CHECKS), bad = Math.random() < 0.6, text = bad ? C.ng : C.ok;
  return quiz('check', '日常点検', `【${C.area}】${C.item}：「${text}」。この結果は？`, bad ? 'よくない（直してから運行）' : 'よい', [bad ? 'よい' : 'よくない（直してから運行）'], bad ? C.fix : 'よい状態です。');
}
function area() {
  const C = pick(CHECKS), areas = ['エンジンルーム', '運転席', '車の周り'];
  return quiz('area', '点検する場所', `日常点検の「${C.item}」は、どこで点検する？（大型車の点検表の例）`, C.area, areas.filter(a => a !== C.area), `「${C.item}」は${C.area}の項目です。`);
}
const SIGNS = ['いつもより加速しづらい', 'ブレーキが効きづらい', 'ハンドルが異常にふるえる・取られる', '聞き慣れない音がする', 'ゴムや樹脂が焼けたような臭いがする', '白い煙や黒い煙が出る'];
function rule() {
  if (Math.random() < 0.4) { const s = pick(SIGNS);
    return quiz('rule', '日常点検の決まり', `走っていて「${s}」ことに気づいた。どうする？（国土交通省などの資料）`, '速やかに安全な場所に止めて、異常がないか確かめる', ['気にせず目的地まで走る', 'スピードを上げて早く帰る'], 'いつもとちがう前兆に気づいたら、速やかに停車し、異常の有無を確かめます。'); }
  const Q = [
    ['大型の事業用トラックの日常点検は、いつ行う？', '1日1回、運行の前に', ['1か月に1回', '車検のときだけ'], '事業用などは、1日1回、運行の前に行います。'],
    ['走っていて、焼けたような臭いや白い煙に気づいた。どうする？', '速やかに安全な場所に止めて、異常がないか確かめる', ['気にせず目的地まで走る', 'スピードを上げて早く帰る'], 'いつもとちがう前兆に気づいたら、速やかに止めて確かめます。'],
    ['日常点検で「よくない」所が見つかった。どうする？', '直してから運行する（自分で直せないときは整備工場などへ）', ['そのまま運行して、帰ってから考える', '記録だけして運行する'], '安全のため、直してから運行します。']
  ];
  const q = pick(Q); return quiz('rule', '日常点検の決まり', q[0], q[1], q[2], q[3]);
}
export const GENS11 = { check, area, rule };
export const PRACTICE11 = ['check', 'area', 'check', 'rule', 'check', 'area'];
export const TEST11 = ['check', 'area', 'rule', 'check', 'rule'];

// 見てさわる：点検の場面を1つずつ見て「よい／よくない」を選ぶ
export function checkToy(host, opt = {}) {
  const order = shuffle(CHECKS.map((c, i) => ({ i, bad: Math.random() < 0.5 })));
  const st = { k: 0, done: 0, ans: null };
  const wrap = document.createElement('div'); wrap.className = 'toy'; host.append(wrap);
  function draw() {
    wrap.innerHTML = '';
    const q = order[st.k % order.length], C = CHECKS[q.i];
    const card = document.createElement('div'); card.className = 'chk-card';
    card.innerHTML = '';
    const a = document.createElement('p'); a.className = 'chk-area'; a.textContent = `${C.area}　${st.k % order.length + 1}/${order.length}`;
    const t = document.createElement('p'); t.className = 'chk-item'; t.textContent = C.item;
    const d = document.createElement('p'); d.className = 'chk-state'; d.textContent = q.bad ? C.ng : C.ok;
    card.append(a, t, d);
    const row = document.createElement('div'); row.className = 'toy-btns';
    const fb = document.createElement('div'); fb.className = 'feedback'; fb.hidden = true;
    const nx = document.createElement('button'); nx.className = 'btn primary'; nx.textContent = 'つぎの点検'; nx.hidden = true; nx.onclick = () => { st.k++; draw(); };
    [['よい', false], ['よくない', true]].forEach(([label, v]) => { const b = document.createElement('button'); b.className = 'btn toy-b'; b.textContent = label;
      b.onclick = () => { if (!fb.hidden) return; const ok = v === q.bad; if (ok) st.done++; fb.hidden = false; fb.className = 'feedback ' + (ok ? 'ok' : 'ng');
        fb.innerHTML = ''; const h1 = document.createElement('b'); h1.textContent = ok ? '正解！' : `ちがいます。これは「${q.bad ? 'よくない' : 'よい'}」状態です。`;
        const p = document.createElement('p'); p.textContent = q.bad ? C.fix : 'よい状態です。'; fb.append(h1, p); nx.hidden = false; if (opt.onChange) opt.onChange({ done: st.done }); };
      row.append(b); });
    wrap.append(card, row, fb, nx);
  }
  draw();
  return { get state() { return { ...st }; } };
}
