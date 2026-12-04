from playwright.sync_api import sync_playwright
U="http://localhost:8765/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    ctx=b.new_context(viewport={"width":360,"height":640},device_scale_factor=3,service_workers="block",locale='en-US')
    ctx.add_init_script("localStorage.setItem('bj-intro','1');localStorage.setItem('bj-lang','en')")
    pg=ctx.new_page();pg.goto(U+"index.html?site");pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/trailer/st-landing.jpg",type="jpeg",quality=92)
    a=ctx.new_page();a.goto(U+"play.html?fakedb");a.wait_for_timeout(1500);a.click("#mpb");a.wait_for_timeout(600);a.fill("#nm","Marie");a.click("#qp");a.wait_for_timeout(3000)
    c=ctx.new_page();c.goto(U+"play.html?fakedb");c.wait_for_timeout(1500);c.click("#mpb");c.wait_for_timeout(600);c.fill("#nm","Lucas");c.wait_for_timeout(1500)
    c.screenshot(path="/tmp/trailer/st-lobby.jpg",type="jpeg",quality=92);print(c.inner_text("#publ"))
    b.close()
