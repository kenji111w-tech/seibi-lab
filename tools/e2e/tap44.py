from playwright.sync_api import sync_playwright
import collections
SMALL="""()=>{const out=[];const sel='#app button, #app input, #app .st-part, #app [data-id], #app .w-nut, #app .lever-spot, #app .tk-part, #app [role=button]';
for(const e of document.querySelectorAll(sel)){const r=e.getBoundingClientRect(); if(!r.width||!r.height) continue; if(e.closest('[hidden]')) continue;
 const w=r.width,h=r.height; if(w<44||h<44){ out.push((e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className)+'|'+e.tagName+'|'+Math.round(w)+'x'+Math.round(h)+'|'+(e.textContent||e.dataset.id||'').trim().slice(0,12)); }}
return out;}"""
res=collections.Counter()
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':360,'height':740})
    pg.goto('http://localhost:8771/'); pg.evaluate("localStorage.setItem('seibi-lab-v1',JSON.stringify({chap:Object.fromEntries([...Array(15)].map((_,i)=>[i+1,{passed:true}]))}))"); pg.goto('http://localhost:8771/'); pg.wait_for_timeout(300)
    def scan(where):
        for x in pg.evaluate(SMALL): res[(x.rsplit('|',1)[0], where.split(' ')[0])]+=1
    scan('title'); 
    D="window.__dbg."
    for s in ['map()','words()','lamps()','lampPractice()','search()','road()','roadKinds()','roadExam(3)','roadPath()','mock()']:
        pg.evaluate(D+s); pg.wait_for_timeout(80); scan(s)
    nL=pg.evaluate("Object.fromEntries(Object.entries(window.__dbg.LESSONS).map(([k,v])=>[k,v.length]))")
    for n in range(1,16):
        pg.evaluate(f"{D}chapter({n})"); scan(f'ch{n}')
        for i in range(nL[str(n)]):
            pg.evaluate(f"{D}lesson({n},{i})"); pg.wait_for_timeout(80); scan(f'L{n}-{i}')
        pg.evaluate(f"{D}practice({n},0,null)"); scan(f'P{n}')
    pg.evaluate(D+"lamps()"); pg.locator('.lamp-card').first.click(); scan('lamp')
import sys
flt=sys.argv[1] if len(sys.argv)>1 else ""
for (k,w),c in sorted(res.items(), key=lambda x:-x[1]):
    if flt in w and "term-link" not in k: print(c, w, k)
