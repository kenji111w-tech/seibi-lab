# 二級（総合）の練習：40問・区分ごとの数（12/12/6/5/5）・同じ問題が出ない・結果の区分の行・合格の判定
from playwright.sync_api import sync_playwright
import collections
errs=[]; bad=[]
U='http://localhost:8771/'
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':360,'height':740})
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m: m.type=='error' and 'ERR_TUNNEL' not in m.text and errs.append(m.text))
    # 種類がすべてあるか
    pg.goto(U); pg.wait_for_timeout(300)
    miss=pg.evaluate("""()=>{const G=window.__dbg.GENS;return window.__dbg.nikyuPlan().filter(x=>x.n!=='lamp'&&!(G[x.n]&&G[x.n][x.name])).map(x=>x.n+':'+x.name)}""")
    if miss: bad.append(('miss',miss))
    for run, mode in enumerate(['all', 'pass_but_short', 'some']):
        pg.goto(U); pg.evaluate("localStorage.clear()"); pg.goto(U); pg.wait_for_timeout(300)
        counts=pg.evaluate("()=>{const c={};for(const x of window.__dbg.nikyuPlan())c[x.ai]=(c[x.ai]||0)+1;return c}")
        if counts!={'0':12,'1':12,'2':6,'3':5,'4':5}: bad.append(('counts',counts))
        pg.evaluate("window.__dbg.road(window.__dbg.map)"); pg.get_by_text('⑤ 二級（総合）の練習').click()
        if '本番の数ではありません' not in pg.inner_text('body'): bad.append('note')
        pg.locator('.actions .btn.primary').click()
        seen=[]; area=collections.Counter()
        for q in range(40):
            head=pg.inner_text('.counter'); a_name=head.split('（')[0]; area[a_name]+=1
            seen.append(pg.evaluate("window.__nk.s"))
            # 答えの位置：problemView が持つ正解を、選択肢の data から読めないので、全部の選択肢を試さずに、正解を __dbg から読む
            ans=pg.evaluate("window.__nk.a")
            n=pg.locator('.choice').count()
            if mode=='all': i=ans
            elif mode=='pass_but_short': i=ans if a_name!='法規' else (ans+1)%n
            else: i=ans if q%3 else (ans+1)%n
            pg.locator('.choice').nth(i).click(); pg.locator('.actions .btn.primary').last.click()
        rows=pg.locator('.mock-row').all_inner_texts(); score=pg.inner_text('.result .score'); res=pg.inner_text('.result')
        dup=[t for t,c in collections.Counter(seen).items() if c>1]
        print(mode, score, dict(area), 'rows', rows, 'dup', len(dup))
        if len(rows)!=5: bad.append(('rows',mode))
        if mode=='all' and '合格の目安をこえました' not in res: bad.append('allpass')
        if mode=='pass_but_short' and ('4割に足りません' not in res or 'こえました！' in res): bad.append('short')
        if dup: bad.append(('dup',mode,dup[:2]))
    br.close()
print('errs', errs)
print('bad', bad)
