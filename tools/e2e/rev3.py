from playwright.sync_api import sync_playwright
import random, sys
big = sys.argv[1]=='big'
errs=[]; probs=[]
CHECK="""()=>{const W=innerWidth;const out=[];const bad=/undefined|NaN|\\[object|null(?![a-z])/;
 if(document.documentElement.scrollWidth>W) out.push('scrollW '+document.documentElement.scrollWidth);
 for(const e of document.querySelectorAll('#app *')){const r=e.getBoundingClientRect(); if(r.width&&r.right>W+1&&!e.closest('svg')) {out.push('over '+e.tagName+'.'+e.className+' '+Math.round(r.right)+' '+(e.textContent||'').slice(0,20)); break;}}
 const t=document.getElementById('app').innerText; const m=t.match(bad); if(m) out.push('text '+t.slice(Math.max(0,m.index-30),m.index+20));
 return out;}"""
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':360,'height':740}, has_touch=True)
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
    pg.goto('http://localhost:8771/')
    pg.evaluate("b=>localStorage.setItem('seibi-lab-v1',JSON.stringify({big:b,chap:Object.fromEntries([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(n=>[n,{passed:true}]))}))", big)
    pg.goto('http://localhost:8771/'); pg.wait_for_timeout(300)
    def close():
        pg.evaluate("document.querySelectorAll('.overlay').forEach(o=>o.remove())")
    def chk(name):
        r=pg.evaluate(CHECK)
        if r: probs.append((name,r))
    chk('title')
    D="window.__dbg."
    for scr in ['map()','words()','lamps()','lampPractice()','search()']:
        pg.evaluate(D+scr); pg.wait_for_timeout(80); chk(scr)
    nL=pg.evaluate("Object.fromEntries(Object.entries(window.__dbg.LESSONS).map(([k,v])=>[k,v.length]))")
    for n in range(1,18):
        pg.evaluate(f"{D}chapter({n})"); pg.wait_for_timeout(60); chk(f'ch{n}')
        for i in range(nL[str(n)]):
            pg.evaluate(f"{D}lesson({n},{i})"); pg.wait_for_timeout(120); chk(f'L{n}-{i}')
            # monkey inside lesson
            for k in range(25):
                els=pg.locator('#app button:visible, #app svg [style*=cursor], #app svg .hit, #app svg g[role=button], #app input:visible')
                c=els.count()
                if not c: break
                e=els.nth(random.randrange(c))
                try:
                    tag=e.evaluate("e=>e.tagName")
                    if tag=='INPUT': e.fill(random.choice(['煙','ナット','','abc','尿素']))
                    else: e.click(timeout=800, force=True)
                except Exception as ex: pass
                pg.wait_for_timeout(15)
                if pg.inner_text('h1')!=pg.inner_text('h1'): pass
            chk(f'L{n}-{i}-monkey'); close()
        for i in range(6):
            pg.evaluate(f"{D}practice({n},{i},null)"); pg.wait_for_timeout(50); chk(f'P{n}-{i}')
            pg.locator('.choice').nth(random.randrange(pg.locator('.choice').count())).click(); pg.wait_for_timeout(30); chk(f'P{n}-{i}-ans')
        pg.evaluate(f"{D}test({n})")
        for q in range(5):
            pg.locator('.choice').first.click(); pg.locator('.actions .btn.primary').last.click(); pg.wait_for_timeout(30)
        chk(f'T{n}-result')
    # lamps each
    nl=pg.evaluate("document.querySelectorAll('.lamp-card, .lamp-row').length")
    pg.evaluate(D+"lamps()"); pg.wait_for_timeout(120); cards=pg.locator("#app .lamp-card"); NC=cards.count()
    for i in range(NC):
        pg.evaluate(D+"lamps()"); pg.wait_for_timeout(40); pg.locator('#app .lamp-card').nth(i).click(); pg.locator('#app button:visible').last.click() if False else None; pg.wait_for_timeout(50); chk(f'lamp{i}')
    print('lampcards',NC)  # 図鑑を開いたときの数（ループのあとの画面ではなく）
    for kw in ['煙','ナット','尿素','ブレーキ','x','ランプ','水','']:
        pg.evaluate(D+"search()"); pg.fill('.search-in',kw); pg.wait_for_timeout(50); chk('search '+kw)
    # 整備士への道・二級（総合）の練習（説明・問題40問・結果）
    pg.evaluate(D+"road(window.__dbg.map)"); pg.wait_for_timeout(60); chk('road')
    pg.evaluate(D+"nikyu()"); pg.wait_for_timeout(60); chk('nikyu-intro')
    pg.evaluate(D+"nikyuRun()"); pg.wait_for_timeout(60)
    for q in range(40):
        chk(f'nikyu-q{q}')
        a=pg.evaluate("window.__nk.a"); n=pg.locator('.choice').count(); pg.locator('.choice').nth(a if q%3 else (a+1)%n).click(); pg.wait_for_timeout(20); chk(f'nikyu-q{q}-ans')
        pg.locator('.actions .btn.primary').last.click(); pg.wait_for_timeout(20)
    chk('nikyu-result'); pg.screenshot(path='/tmp/nikyu_result_%s.png' % ('big' if big else 'norm'), full_page=True)
    for pr in probs: print(pr)
    print('n probs',len(probs),'errs',errs[:10])
