import sys,os,time
sys.path.insert(0,'/tmp/series');from specs import S
from playwright.sync_api import sync_playwright
name=sys.argv[1];sp=S[name];FPS=30;DT=1000/FPS
out=f'/tmp/series/{name}/f';os.makedirs(out,exist_ok=True)
U=f"http://localhost:8765/play.html?deck={sp['deck']}"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    ctx=b.new_context(viewport={"width":360,"height":640},device_scale_factor=3,service_workers="block")
    ctx.add_init_script("localStorage.setItem('bj-coach','1');localStorage.setItem('bj-lang','en');localStorage.setItem('bj-state',JSON.stringify({bank:2000,lastBet:0,stats:{p:0,w:0,l:0}}))")
    pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.clock.install();pg.goto(U);pg.clock.run_for(1500)
    pg.click("#play");pg.clock.run_for(800);pg.mouse.click(180,320);pg.clock.run_for(1800)
    pg.mouse.click(212,592);pg.clock.run_for(600)
    def swipe(x0,y0,x1,y1):
        pg.mouse.move(x0,y0);pg.mouse.down();pg.mouse.move((x0+x1)/2,(y0+y1)/2,steps=2);pg.mouse.move(x1,y1,steps=2);pg.mouse.up()
    A={'deal':lambda:swipe(180,420,180,250),'down':lambda:swipe(180,330,180,500),'stand':lambda:swipe(90,420,270,420),
       'tap':lambda:pg.mouse.click(180,420),'hold':lambda:(pg.mouse.move(180,420),pg.mouse.down()),'release':lambda:pg.mouse.up()}
    acts=[]
    for t,a in sp['acts']:
        acts.append((t,a))
        if a=='hold': acts.append((t+1.0,'release'))
    N=int(sp['length']*FPS)
    for i in range(N):
        t=i/FPS
        while acts and t>=acts[0][0]: A[acts.pop(0)[1]]()
        pg.clock.run_for(int(round((i+1)*DT)-round(i*DT)))
        pg.screenshot(path=f"{out}/{i:04d}.jpg",type="jpeg",quality=92)
    print(name,N,errs);b.close()
