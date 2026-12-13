# 整備の学校：tools/e2e のテストを1回で全部走らせ、1行ずつ結果をまとめる
# 使い方：python3 tools/e2e/all.py      （サーバーは serve.sh で自動で立てる）
import subprocess, re, sys, os, time
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
subprocess.run(['bash', os.path.join(HERE, 'serve.sh')], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1)  # サーバーが出力の口をにぎったままにならないように
U = 'http://127.0.0.1:8771/'
TESTS = [  # （名前, コマンド, 制限時間[秒]）
  ('rev1  画面のくずれ（ふつう）', ['python3', 'tools/e2e/rev1.py'], 600),
  ('rev3  画面のくずれ（大きい）', ['python3', 'tools/e2e/rev3.py', 'big'], 900),
  ('road  整備士への道', ['python3', 'tools/e2e/road.py'], 300),
  ('mock3 模擬テスト', ['python3', 'tools/e2e/mock3.py'], 300),
  ('nikyu 二級の練習', ['python3', 'tools/e2e/nikyu.py'], 300),
  ('back  もどるの総点検', ['python3', 'tools/e2e/back.py', U, '整備の学校', '2'], 600),
  ('prac  練習の画面', ['python3', 'tools/e2e/prac_layout.py'], 300),
  ('test  確認テスト・模擬', ['python3', 'tools/e2e/test_layout.py'], 300),
  ('lamp  図鑑・症状さがし', ['python3', 'tools/e2e/lamp_layout.py'], 300),
  ('lampq 警告灯クイズ', ['node', 'tools/e2e/lampquiz.mjs'], 120),
  ('sprac 練習の重なり', ['node', 'tools/e2e/sprac.mjs'], 300),
]
def judge(out, code):
  # キュッポ工房のバー（github.io）は作業場所から読み込めない。その読み込み失敗だけは数えない
  out = re.sub(r"'?(error: )?Failed to load resource: net::ERR_TUNNEL_CONNECTION_FAILED'?,? ?", '', out)
  if code != 0 or 'Traceback' in out: return False, 'エラーで止まった'
  bad = []
  for m in re.finditer(r"errs \[(.*?)\]", out):
    if m.group(1).strip(): bad.append('errs')
  for m in re.finditer(r'"nbad": (\d+)', out):
    if int(m.group(1)): bad.append('nbad')
  for m in re.finditer(r"\bbad \[(.*?)\]", out):
    if m.group(1).strip(): bad.append('bad')
  for m in re.finditer(r"probs (\d+)", out):
    if int(m.group(1)): bad.append('probs')
  for m in re.finditer(r"まずいもの (\d+)", out):
    if int(m.group(1)): bad.append('まずいもの')
  for m in re.finditer(r"続けて同じ (\d+)\s+3問以内に同じ (\d+)", out):
    if int(m.group(1)) or int(m.group(2)): bad.append('重なり')
  return (not bad), ','.join(sorted(set(bad))) or 'ok'
ok = ng = 0
for name, cmd, t in TESTS:
  t0 = time.time()
  try:
    p = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, timeout=t); out, code = p.stdout + p.stderr, p.returncode
  except subprocess.TimeoutExpired:
    out, code = 'timeout', 1
  good, why = judge(out, code)
  ok += good; ng += (not good)
  last = [l for l in out.strip().splitlines() if l.strip()][-1:] or ['']
  print(f"{'OK' if good else 'NG'}  {name}  {int(time.time()-t0)}秒  {why}  | {last[0][:80]}", flush=True)
print(f'OK {ok} / NG {ng}')
sys.exit(1 if ng else 0)
