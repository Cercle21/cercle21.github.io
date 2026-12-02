from playwright.sync_api import sync_playwright
import base64
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1440,"height":2560},device_scale_factor=2,service_workers="block")
    pg.goto("http://localhost:8765/index.html"); pg.wait_for_timeout(2500)
    for k in ['AS','KH','QD','10C','5H','back']:
        d=pg.evaluate("k=>window.BJ.img(k).toDataURL('image/png')",k)
        open(f'/tmp/bgr/{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
