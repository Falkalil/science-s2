# python3 test.py <dir> [names...]  — يشغّلُ كلَّ تجربةٍ حتى النهايةِ ويلتقطُ صورًا
import sys, os, glob, asyncio
from playwright.async_api import async_playwright
d = sys.argv[1]; names = sys.argv[2:]
files = [f'{d}/{n}.html' for n in names] if names else sorted(f for f in glob.glob(f'{d}/*.html') if not f.endswith('index.html'))
os.makedirs('/home/claude/shots', exist_ok=True)

async def run(b, f):
    n = os.path.basename(f)[:-5]; errs = []
    pg = await b.new_page(viewport={'width': 600, 'height': 400})
    pg.on('pageerror', lambda e: errs.append('PE ' + str(e)[:200]))
    pg.on('console', lambda m: m.type == 'error' and errs.append('CE ' + m.text[:200]))
    await pg.goto('file://' + os.path.abspath(f) + '?fast&lo'); await pg.wait_for_timeout(2500)
    try:
        await pg.click('[data-h]', timeout=120000); await pg.click('#start'); await pg.wait_for_timeout(1500)
        steps = 0
        for it in range(200):
            if await pg.evaluate("document.querySelector('#sNum').textContent") == 'النتيجة': break
            opt = await pg.query_selector('#sQ .opt:not(.no)')
            if opt:
                try: await opt.click(timeout=5000)
                except Exception: pass
                await pg.wait_for_timeout(200)
                nx = await pg.query_selector('#sQ .nx')
                if nx: await nx.click()
                await pg.wait_for_timeout(200); continue
            go = await pg.query_selector('#go')
            if await go.is_visible() and await go.is_enabled():
                steps += 1
                if steps == 2: await pg.screenshot(path=f'/home/claude/shots/{n}-a.png')
                await go.click()
            await pg.wait_for_timeout(300)
        end = await pg.evaluate("document.querySelector('#sNum').textContent")
        await pg.screenshot(path=f'/home/claude/shots/{n}-z.png')
        print(('OK ' if end == 'النتيجة' and not errs else 'XX ') + n, steps, end, errs[:3], flush=True)
    except Exception as e: print('XX', n, 'EXC', str(e)[:200], errs[:3], flush=True)
    await pg.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        sem = asyncio.Semaphore(2)
        async def one(f):
            async with sem: await run(b, f)
        await asyncio.gather(*[one(f) for f in files])
        await b.close()
asyncio.run(main())
