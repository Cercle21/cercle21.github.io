from playwright.sync_api import sync_playwright
import time,sys
U="http://localhost:8765/play.html?deck=8S,AH,8D,5C,10H,KD,10S,9C"
FPS=30;DT=1000/FPS
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    ctx=b.new_context(viewport={"width":360,"height":640},device_scale_factor=3,service_workers="block")
    ctx.add_init_script("localStorage.setItem('bj-coach','1');localStorage.setItem('bj-lang','fr');localStorage.setItem('bj-state',JSON.stringify({bank:2000,lastBet:0,stats:{p:0,w:0,l:0}}))")
    pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.clock.install();pg.goto(U);pg.clock.run_for(1500)
    pg.click("#play");pg.clock.run_for(800);pg.mouse.click(180,320);pg.clock.run_for(1800)
    pg.mouse.click(212,592);pg.clock.run_for(600)
    def swipe(x0,y0,x1,y1):
        pg.mouse.move(x0,y0);pg.mouse.down();pg.mouse.move((x0+x1)/2,(y0+y1)/2,steps=2);pg.mouse.move(x1,y1,steps=2);pg.mouse.up()
    acts={0.3:lambda:swipe(180,420,180,250),  # distribuer
          4.6:lambda:swipe(180,330,180,500),  # pas d'assurance
          9.2:lambda:swipe(180,330,180,500),  # séparer
          12.8:lambda:swipe(90,420,270,420),  # rester main 1
          14.6:lambda:swipe(90,420,270,420)}  # rester main 2
    N=int(21.0*FPS);t0=time.time()
    for i in range(N):
        t=i/FPS
        for at in list(acts):
            if t>=at: acts.pop(at)()
        pg.clock.run_for(int(round((i+1)*DT)-round(i*DT)))
        pg.screenshot(path=f"/tmp/short/f2/{i:04d}.jpg",type="jpeg",quality=92)
        if i%90==0: print(i,round(time.time()-t0),flush=True)
    print("done",errs);b.close()
