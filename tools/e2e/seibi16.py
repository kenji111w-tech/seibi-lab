from playwright.sync_api import sync_playwright
errs=[]; probs=[]
CHECK=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'check.js')).read()
with sync_playwright() as p:
    br=p.chromium.launch()
    for big in [False, True]:
        tag='big' if big else 'norm'
        pg=br.new_page(viewport={'width':360,'height':740}, has_touch=True)
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
        pg.goto('http://localhost:8771/'); pg.evaluate("b=>localStorage.setItem('seibi-lab-v1',JSON.stringify({big:b,chap:Object.fromEntries([...Array(15)].map((_,i)=>[i+1,{passed:true}]))}))", big); pg.goto('http://localhost:8771/'); pg.wait_for_timeout(300)
        def chk(n):
            r=pg.evaluate(CHECK)
            if r: probs.append((tag,n,r))
        pg.click('text=つづきから'); print(tag, pg.inner_text('.next-up').replace('\n',' '))
        pg.click('.next-up'); pg.click('text=① 見てさわる'); pg.wait_for_timeout(100)
        for i in range(4):
            chk(f'L{i}')
            if pg.locator('.lt-ops').count():
                for t in ['前照灯を点ける','ブレーキをふむ','ギアを後退（R）','右ウインカー','左ウインカー']:
                    pg.click(f'text={t}'); pg.wait_for_timeout(30)
                pg.screenshot(path=f'/tmp/c16_{tag}_light.png', full_page=True)
                for k in range(7):
                    pg.locator('.lt-ans .choice').nth(k).click(); pg.wait_for_timeout(30)
                    if pg.locator('.done:visible').count(): break
            if pg.locator('.bl-cell').count():
                for k in range(6):
                    pg.locator('.bl-cell').nth(k).click(force=True); pg.wait_for_timeout(20)
                    if pg.locator('.done:visible').count(): break
                pg.screenshot(path=f'/tmp/c16_{tag}_batt.png', full_page=True)
            print(tag, i, 'done', pg.locator('.done:visible').count()); chk(f'L{i}b')
            pg.locator('.actions .btn.primary:visible').last.click(); pg.wait_for_timeout(100)
        pg.evaluate("__dbg.chapter(16)")
        pg.evaluate("""()=>{const G=window.__dbg.GENS;for(const n in G)for(const k in G[n]){const f=G[n][k];G[n][k]=(...a)=>{const r=f(...a);window.__last=r;return r;}}}""")
        pg.click('text=③ 確認テスト')
        for q in range(5):
            pg.locator('.choice').nth(pg.evaluate("window.__last.answer")).click(); chk('t'+str(q)); pg.locator('.actions .btn.primary').last.click()
        print(tag, pg.inner_text('.result').replace('\n',' '))
    for x in probs: print(x)
    print('errs',errs)
