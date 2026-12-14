# 警告灯の図鑑（一覧・全灯のくわしい画面）・警告灯クイズ・症状さがしを文字「大きい」390×844で開き、横はみ出し・エラーと、各灯の「対処法」「どこが悪そうか」の見出しがあるかを見る
import asyncio
from playwright.async_api import async_playwright
CHK="""()=>{const o=[];document.querySelectorAll('main *, .overlay *').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.right>391||b.left<-1))o.push((e.className.baseVal??e.className)+':'+Math.round(b.right))});return {sw:document.documentElement.scrollWidth,o:o.slice(0,3)}}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://127.0.0.1:8771/'); await pg.wait_for_timeout(400); await pg.click('text=文字の大きさ')
    bad=[]
    async def chk(t):
      r=await pg.evaluate(CHK)
      if r['sw']>390 or r['o']: bad.append((t,r))
    await pg.evaluate('__dbg.lamps()'); await pg.wait_for_timeout(200); await chk('list'); await pg.screenshot(path='/tmp/L_list.png',full_page=True)
    n=await pg.locator('main .lamp-card, main button.lamp').count(); print('cards',n)
    sel='main .lamp-card' if await pg.locator('main .lamp-card').count() else 'main button.lamp'
    for i in range(n):
      await pg.evaluate('__dbg.lamps()'); await pg.wait_for_timeout(100)
      await pg.locator(sel).nth(i).click(); await pg.wait_for_timeout(150); await chk(f'lamp{i}')
      txt=await pg.locator('main').inner_text()
      if '対処' not in txt or 'どこが' not in txt: bad.append((f'lamp{i}','missing heading'))
      if i in (0,9,10): await pg.screenshot(path=f'/tmp/L_{i}.png',full_page=True)
    for i in range(6):
      await pg.evaluate(f'__dbg.lampPractice({i})'); await pg.wait_for_timeout(150); await chk(f'lp{i}')
      c=pg.locator('.choice:not([disabled]):visible')
      if await c.count(): await c.last.click(); await pg.wait_for_timeout(120); await chk(f'lp{i}a')
      if i==0: await pg.screenshot(path='/tmp/L_prac.png',full_page=True)
    for q in ['水温','煙','ナット','尿素','ブレーキ','zzz','排気ブレーキが効かない','エアコンをつけるとキュルキュル鳴く','ミラーが曇る','油圧警告灯','アイドリングが不安定','尿素噴射異常']:
      await pg.evaluate('__dbg.search()'); await pg.wait_for_timeout(100)
      await pg.locator('main input').fill(q); await pg.wait_for_timeout(200); await chk('s'+q)
      if q=='煙': await pg.screenshot(path='/tmp/L_s.png',full_page=True)
      it=pg.locator('main .sym button, main button.sym, main .sym-item')
      if await it.count(): await it.first.click(); await pg.wait_for_timeout(150); await chk('sd'+q)
    print('bad',bad,'errs',errs); await b.close()
asyncio.run(main())
