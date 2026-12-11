from playwright.sync_api import sync_playwright
import sys
errs=[]; probs=[]
CHECK=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'check.js')).read()
with sync_playwright() as p:
    br=p.chromium.launch()
    for big in [False, True]:
        pg=br.new_page(viewport={'width':360,'height':740}, has_touch=True)
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
        pg.goto('http://localhost:8771/'); pg.evaluate("b=>localStorage.setItem('seibi-lab-v1',JSON.stringify({big:b,chap:{1:{passed:true},2:{passed:true}}}))", big); pg.goto('http://localhost:8771/'); pg.wait_for_timeout(300)
        tag='big' if big else 'norm'
        def chk(n):
            r=pg.evaluate(CHECK)
            if r: probs.append((tag,n,r))
        pg.click('text=つづきから'); pg.click('text=🎓 整備士への道'); chk('road'); pg.screenshot(path=f'/tmp/r_{tag}_0.png', full_page=True)
        pg.click('text=① 新しい資格の分け方'); chk('kinds'); pg.screenshot(path=f'/tmp/r_{tag}_1.png', full_page=True)
        pg.click('text=試験のしくみへ'); chk('exam3'); 
        pg.locator('.road-range').fill('25'); chk('exam3-25'); print(tag, pg.inner_text('.road-msg'))
        pg.screenshot(path=f'/tmp/r_{tag}_2.png', full_page=True)
        pg.click('text=二級（総合）'); pg.locator('.road-range').fill('30'); chk('exam2'); print(tag, pg.inner_text('.road-msg')); pg.screenshot(path=f'/tmp/r_{tag}_3.png', full_page=True)
        pg.click('text=道のりへ'); chk('path'); pg.screenshot(path=f'/tmp/r_{tag}_4.png', full_page=True)
        pg.evaluate("""()=>{const G=window.__dbg.GENS;for(const n in G)for(const k in G[n]){const f=G[n][k];G[n][k]=(...a)=>{const r=f(...a);window.__last=r;return r;}}}""")
        pg.click('text=模擬テストへ'); chk('mock1')
        chs=[]
        for q in range(30):
            chs.append(pg.inner_text('.counter'))
            ans=pg.evaluate("window.__last.answer"); n=pg.locator('.choice').count()
            pg.locator('.choice').nth(ans if q%4 else (ans+1)%n).click(); chk(f'mq{q}')
            if q==3:
                pg.click('.back'); pg.wait_for_timeout(50); pg.screenshot(path=f'/tmp/r_{tag}_quit.png'); pg.click('text=つづける'); 
            pg.locator('.actions .btn.primary').last.click(); pg.wait_for_timeout(20)
        chk('mockres'); print(tag, pg.inner_text('.result').replace('\n',' '), len(set(chs)))
        pg.screenshot(path=f'/tmp/r_{tag}_5.png', full_page=True)
        print(tag, 'saved', pg.evaluate("localStorage.getItem('seibi-lab-v1')")[-60:])
        pg.locator('.actions .btn.primary').last.click(); print(tag, pg.inner_text('.step.done') if pg.locator('.step.done').count() else 'no done')
        pg.click('text=④ 模擬テスト'); pg.locator('.choice').first.click(); pg.locator('.actions .btn.primary').last.click(); pg.click('.back'); pg.click('.pop .btn.primary'); print(tag,'quit ->', pg.inner_text('h1'))
    for x in probs: print(x)
    print('errs', errs)
