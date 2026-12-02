import sys,base64
from playwright.sync_api import sync_playwright
s=sys.argv[1] if len(sys.argv)>1 else '1'
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1080,"height":1920})
    logs=[];pg.on("console",lambda m:logs.append(m.text));pg.on("pageerror",lambda e:logs.append(str(e)))
    pg.goto(f"http://localhost:8770/render.html?s={s}");pg.wait_for_function("window.DONE===true",timeout=300000)
    d=pg.evaluate("document.querySelector('canvas').toDataURL('image/png')")
    open('/tmp/bgr/out.png','wb').write(base64.b64decode(d.split(',')[1]))
    print(logs[:5]);b.close()
