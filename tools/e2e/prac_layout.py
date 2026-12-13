# 練習問題の画面：全17章×3問を文字「大きい」390×844で開いて答え、横にはみ出す要素がないかを見る。各章1問目は /tmp/P{n}.png に保存
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://127.0.0.1:8771/'); await pg.wait_for_timeout(500); await pg.click('text=文字の大きさ')
    bad=[]
    for n in range(1,18):
      for i in range(3):
        await pg.evaluate(f'__dbg.practice({n},{i})'); await pg.wait_for_timeout(150)
        nch=await pg.locator('.choice').count()
        await pg.locator('.choice').nth(nch-1).click(); await pg.wait_for_timeout(150)
        r=await pg.evaluate("""()=>{const o=[];document.querySelectorAll('main *').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.right>391||b.left<-1))o.push(e.className+':'+Math.round(b.right))});return {sw:document.documentElement.scrollWidth,o:o.slice(0,3)}}""")
        if r['sw']>390 or r['o']: bad.append((n,i,r))
        if i==0: await pg.screenshot(path=f'/tmp/P{n}.png',full_page=True)
    print('bad',bad,'errs',errs)
    await b.close()
asyncio.run(main())
