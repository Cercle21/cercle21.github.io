import sys,urllib.parse
sys.path.insert(0,'/tmp/series');from specs import S
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={"width":1080,"height":1920})
    for name,sp in S.items():
        for i,(a,c) in enumerate(sp['caps']):
            pg.goto("http://localhost:8765/tools/short-cap.html?"+urllib.parse.urlencode({'a':a,'b':c}));pg.wait_for_function("window.R==1")
            pg.locator(".f").screenshot(path=f"/tmp/series/{name}/p{i}.png",omit_background=True)
            h=pg.evaluate("Math.round(document.querySelector('.cap').getBoundingClientRect().bottom)")
            if h>320: print("TOO TALL",name,i,h)
    b.close()
print('plates ok')
