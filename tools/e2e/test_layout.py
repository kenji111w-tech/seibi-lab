# 確認テスト（1・6・12・17章）と模擬テストを文字「大きい」390×844で最後まで答え、問題の途中・結果画面で横にはみ出す要素がないかを見る
import asyncio
from playwright.async_api import async_playwright
CHK="""()=>{const o=[];document.querySelectorAll('main *, .overlay *').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.right>391||b.left<-1))o.push(e.className+':'+Math.round(b.right))});return {sw:document.documentElement.scrollWidth,o:o.slice(0,3)}}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://127.0.0.1:8771/'); await pg.wait_for_timeout(500); await pg.click('text=文字の大きさ')
    bad=[]
    async def answer_all(tag,maxq=40):
      for q in range(maxq):
        c=pg.locator('.choice:not([disabled])')
        if not await c.count(): break
        await c.nth(q%await c.count()).click(); await pg.wait_for_timeout(80)
        r=await pg.evaluate(CHK)
        if r['sw']>390 or r['o']: bad.append((tag,q,r))
        if q==0: await pg.screenshot(path=f'/tmp/T_{tag}_q.png',full_page=True)
        nx=pg.locator('main .btn.primary:visible')
        if await nx.count(): await nx.last.click(); await pg.wait_for_timeout(80)
      r=await pg.evaluate(CHK)
      if r['sw']>390 or r['o']: bad.append((tag,'end',r))
      await pg.screenshot(path=f'/tmp/T_{tag}_end.png',full_page=True)
    for n in (1,6,12,17):
      await pg.evaluate(f'__dbg.test({n})'); await pg.wait_for_timeout(150); await answer_all(f'test{n}')
    await pg.evaluate('__dbg.mock()'); await pg.wait_for_timeout(200); await answer_all('mock',40)
    print('bad',bad,'errs',errs)
    await b.close()
asyncio.run(main())
