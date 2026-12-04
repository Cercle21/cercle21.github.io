import time,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    ctx=b.new_context(viewport={"width":360,"height":640},device_scale_factor=1.5,service_workers="block")
    ctx.add_init_script("localStorage.setItem('bj-lang','en')")
    pg=ctx.new_page();pg.goto("http://localhost:8765/play.html");pg.wait_for_timeout(3500)
    pg.evaluate("document.getElementById('play').click()");t0=time.time();ts=[];i=0
    while time.time()-t0<8.5:
        pg.screenshot(path=f"/tmp/trailer/intrort/{i:04d}.jpg",type="jpeg",quality=92);ts.append(time.time()-t0);i+=1
    json.dump(ts,open('/tmp/trailer/intrort/ts.json','w'));print(i,'frames',round(i/8.5,1),'fps');b.close()
