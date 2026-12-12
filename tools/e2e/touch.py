# 指のタップ（touchscreen.tap）だけで、見てさわるを最後（.done が出る）まで進められるか（python3 tools/e2e/touch.py 12 14 15 16 17）
from playwright.sync_api import sync_playwright
import random, sys
chs=[int(x) for x in sys.argv[1:]] or [12,14,15,16,17]
SEL=".toy button:not([disabled]), .toy .st-part, .toy .bl-cell, .toy .tk-part, .toy [data-id], .toy .w-nut, .toy .lever-spot"
res=[]; errs=[]
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':390,'height':844}, has_touch=True, is_mobile=True)
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8771/'); pg.evaluate("localStorage.setItem('seibi-lab-v1',JSON.stringify({chap:Object.fromEntries([...Array(17)].map((_,i)=>[i+1,{passed:true}]))}))"); pg.goto('http://localhost:8771/'); pg.wait_for_timeout(300)
    nL=pg.evaluate("Object.fromEntries(Object.entries(window.__dbg.LESSONS).map(([k,v])=>[k,v.length]))")
    for n in chs:
        for i in range(nL[str(n)]):
            for trial in range(3):
                pg.evaluate(f"__dbg.lesson({n},{i})"); pg.wait_for_timeout(120)
                if pg.locator('.toy').count()==0: break
                done=False
                for k in range(80):
                    if pg.locator('.done:visible').count(): done=True; break
                    els=[e for e in pg.locator(SEL).all() if e.is_visible()]
                    if not els: break
                    e=random.choice(els); b=e.bounding_box()
                    if not b: continue
                    pg.touchscreen.tap(b['x']+b['width']/2, b['y']+b['height']/2); pg.wait_for_timeout(60)
                if pg.locator('.toy').count()==0: break
                if done: break
            if pg.locator('.toy').count(): res.append((n,i,done,k))
    for r in res: print(r)
    print('errs',errs)
