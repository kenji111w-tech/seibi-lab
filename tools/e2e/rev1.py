from playwright.sync_api import sync_playwright
errs=[]; log=[]
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':360,'height':740}, has_touch=True)
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
    pg.goto('http://localhost:8771/'); pg.evaluate("localStorage.clear()"); pg.goto('http://localhost:8771/'); pg.wait_for_timeout(300)
    pg.evaluate("""()=>{const G=window.__dbg.GENS;for(const n in G)for(const k in G[n]){const f=G[n][k];G[n][k]=(...a)=>{const r=f(...a);window.__last=r;return r;}}}""")
    pg.locator('button').first.click(); pg.wait_for_timeout(150)
    for n in range(1,17):
        chaps=pg.locator('.chap')
        # lock state of chapter n and n+1 before
        txt=chaps.nth(n-1).inner_text()
        locked_next = (n<16) and ('🔒' in chaps.nth(n).inner_text())
        chaps.nth(n-1).click(); pg.wait_for_timeout(100)
        h1=pg.inner_text('h1')
        pg.click('text=③ 確認テスト'); pg.wait_for_timeout(100)
        for q in range(5):
            ans=pg.evaluate("window.__last.answer")
            pg.locator('.choice').nth(ans).click(); pg.wait_for_timeout(30)
            pg.locator('.actions .btn.primary').last.click(); pg.wait_for_timeout(60)
        res=pg.inner_text('.result')
        pg.click('text=章の地図へ'); pg.wait_for_timeout(100)
        after = pg.locator('.chap').nth(n).inner_text() if n<16 else ''
        log.append((n,h1,locked_next,res.replace('\n',' '),after.replace('\n',' ')[:40]))
    for l in log: print(l)
    print('errs',errs)
