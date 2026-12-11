from playwright.sync_api import sync_playwright
import collections
errs=[]
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':360,'height':740})
    pg.on('pageerror',lambda e:errs.append(str(e)))
    for run in range(3):
        pg.goto('http://localhost:8771/'); pg.evaluate("localStorage.clear()"); pg.goto('http://localhost:8771/'); pg.wait_for_timeout(300)
        pg.evaluate("""()=>{window.__log=[];const G=window.__dbg.GENS;for(const n in G)for(const k in G[n]){const f=G[n][k];G[n][k]=(...a)=>{const r=f(...a);window.__last=r;window.__log.push(n+'|'+r.title+'|'+r.text);return r;}}}""")
        pg.evaluate("window.__dbg.mock()")
        for q in range(30):
            a=pg.evaluate("window.__last.answer"); pg.locator('.choice').nth(a if q%5 else (a+1)%pg.locator('.choice').count()).click(); pg.locator('.actions .btn.primary').last.click()
        log=pg.evaluate("window.__log"); texts=[l.split('|',2)[2] for l in log]
        dup=[t for t,c in collections.Counter(texts).items() if c>1]
        rows=pg.locator('.mock-row').all_inner_texts()
        print(run, len(log), 'dup', len(dup), dup[:3], pg.inner_text('.result .score'), 'rows', len(rows), sum(int(r.split('/')[-1]) for r in rows))
    print(errs)
