# 画面の通し試験（Playwright）

先に `bash tools/e2e/serve.sh`（http://localhost:8771 で配信）。そのあと：

- `python3 tools/e2e/rev1.py` … 新しい保存で、第1章から確認テストに合格していき、次の章が順に開くか
- `python3 tools/e2e/rev2.py` … 3/5では開かない・鍵の章は押せない・こわれた保存データ11通りでも開く
- `python3 tools/e2e/rev3.py big` / `normal` … 文字大きい／ふつうで、全章の画面・見てさわるのランダム押し・練習・テスト結果・図鑑・症状さがしに、はみ出し／undefined／エラーがないか（数分かかる）
- `python3 tools/e2e/mock3.py` … 模擬テストを3回。同じ問題の重なり・章ごとの表
- `python3 tools/e2e/road.py` … 整備士への道の画面
- `python3 tools/e2e/tap44.py [しぼりこみ]` … 押せる所が44px未満のものを出す（ことばのリンクは ::after で44pxあるので除く）
- `python3 tools/e2e/seibi16.py` … 第16章の見てさわる・確認テスト（章ごとの試験の例）

章の数をふやしたら、rev1.py と rev3.py の `range(1, N+1)` と、保存データの章の配列を直す。画面写真は /tmp に出る。
- `python3 tools/e2e/touch.py 12 14 …` … 指のタップ（touchscreen.tap）だけで、見てさわるの「できた」まで進めるか（ランダムに押すので、決まった順に答える見てさわるは80回で届かないことがある。そのときは手順のある rev1 などで確かめる）
- `node tools/e2e/sprac.mjs` … 練習で同じ問題が続かないか（各章300問。続けて同じ・3問以内に同じを数える）

- back.py：「もどる」の総点検。`python3 tools/e2e/back.py http://127.0.0.1:8771/ 整備の学校 2 ["__dbg.chapter(5)"]`（URL、最初の画面の見出し、たどる深さ、始める画面）。ボタンをたどってから、もどるを押し続け、最初の画面まで戻れるか・エラーがないかを見る。
