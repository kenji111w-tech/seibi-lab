from playwright.sync_api import sync_playwright
import json
errs=[]
BAD=['{','null','[]','"x"','123','{"chap":"x"}','{"chap":[1,2]}','{"chap":{"1":null,"2":"y","3":{"passed":"true","solved":"abc","best":-5}}}','{"chap":{"1":{"passed":true,"solved":1e309,"best":NaN}}}','{"big":"yes","chap":{"__proto__":{"passed":true}}}','{"chap":{"0":{"passed":true},"99":{"passed":true}}}']
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':360,'height':740}, has_touch=True)
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
    pg.goto('http://localhost:8771/'); pg.evaluate("localStorage.clear()"); pg.goto('http://localhost:8771/'); pg.wait_for_timeout(300)
    pg.evaluate("""()=>{const G=window.__dbg.GENS;for(const n in G)for(const k in G[n]){const f=G[n][k];G[n][k]=(...a)=>{const r=f(...a);window.__last=r;return r;}}}""")
    pg.locator('button').first.click(); pg.wait_for_timeout(150)
    # locked click
    pg.locator('.chap').nth(1).click(force=True); pg.wait_for_timeout(100); print('locked click ->', pg.inner_text('h1'))
    pg.locator('.chap').nth(0).click(); pg.click('text=③ 確認テスト')
    for q in range(5):
        ans=pg.evaluate("window.__last.answer"); n=pg.locator('.choice').count()
        pg.locator('.choice').nth(ans if q<3 else (ans+1)%n).click(); pg.locator('.actions .btn.primary').last.click(); pg.wait_for_timeout(40)
    print('3/5:', pg.inner_text('.result').replace('\n',' '), '| review items', pg.locator('.review-q.ng').count())
    pg.click('text=章の地図へ'); print('ch2 after fail:', pg.locator('.chap').nth(1).inner_text().replace('\n',' ')[-6:])
    for b in BAD:
        pg.evaluate("v=>localStorage.setItem('seibi-lab-v1',v)", b); pg.goto('http://localhost:8771/'); pg.wait_for_timeout(250)
        ok1=pg.locator('h1').count()
        pg.locator('button').first.click(); pg.wait_for_timeout(100)
        nch=pg.locator('.chap').count(); open_=[i+1 for i in range(nch) if '🔒' not in pg.locator('.chap').nth(i).inner_text()]
        pg.locator('.chap').nth(0).click(); pg.wait_for_timeout(80); pg.click('text=② 練習'); pg.locator('.choice').first.click(); pg.wait_for_timeout(50)
        st=pg.evaluate("localStorage.getItem('seibi-lab-v1')")
        print(b[:40].ljust(40), 'h1',ok1,'chaps',nch,'open',open_, 'big', pg.evaluate("document.documentElement.classList.contains('big')"), 'saved', st[:70])
    print('errs',errs)
