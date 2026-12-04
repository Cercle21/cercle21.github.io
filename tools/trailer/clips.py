import sys,os
from playwright.sync_api import sync_playwright
FPS=30;DT=1000/FPS
def run(name,url,init,setup,acts,length):
    out=f'/tmp/trailer/{name}';os.makedirs(out,exist_ok=True)
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
        ctx=b.new_context(viewport={"width":360,"height":640},device_scale_factor=3,service_workers="block")
        ctx.add_init_script(init)
        pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        pg.clock.install();pg.goto(url);pg.clock.run_for(1500)
        setup(pg)
        acts=sorted(acts,key=lambda a:a[0]);N=int(length*FPS)
        for i in range(N):
            t=i/FPS
            while acts and t>=acts[0][0]: acts.pop(0)[1](pg)
            pg.clock.run_for(int(round((i+1)*DT)-round(i*DT)))
            pg.screenshot(path=f"{out}/{i:04d}.jpg",type="jpeg",quality=92)
        print(name,N,errs);b.close()
def swipe(x0,y0,x1,y1):
    def f(pg):
        pg.mouse.move(x0,y0);pg.mouse.down();pg.mouse.move((x0+x1)/2,(y0+y1)/2,steps=2);pg.mouse.move(x1,y1,steps=2);pg.mouse.up()
    return f
base="localStorage.setItem('bj-lang','en');localStorage.setItem('bj-state',JSON.stringify({bank:2000,lastBet:0,stats:{p:0,w:0,l:0}}));"
w=sys.argv[1]
if w=='intro':
    run('intro',"http://localhost:8765/play.html",base,lambda pg:pg.evaluate("document.getElementById('play').click()"),[],9.5)
if w=='hand':
    def setup(pg):
        pg.click('#play');pg.clock.run_for(800);pg.mouse.click(180,320);pg.clock.run_for(1800)
    run('hand',"http://localhost:8765/play.html?deck=6H,6C,5D,10S,10H,9C,4D,8S",base+"localStorage.setItem('bj-coach','1');localStorage.setItem('bj-count','1');",setup,
        [(0.6,lambda pg:pg.mouse.click(212,592)),(1.2,lambda pg:pg.mouse.click(148,592)),(2.0,swipe(180,420,180,250)),(6.8,swipe(180,420,180,250))],13.5)
if w=='academy':
    def setup(pg):
        pg.click('#acad');pg.clock.run_for(1200)
    acts=[]
    for k in range(60): acts.append((1.6+k*0.05,lambda pg:pg.mouse.wheel(0,9)))
    jsclick=lambda sel,txt:(lambda pg:pg.evaluate("([s,t])=>{const b=[...document.querySelectorAll(s)].find(e=>e.textContent.includes(t));if(b)b.click();return !!b}",[sel,txt]))
    acts.append((4.2,jsclick('button.mh','Basic strategy')))
    acts.append((5.2,jsclick('button.row','Basic strategy: hard hands')))
    for k in range(70): acts.append((6.6+k*0.05,lambda pg:pg.mouse.wheel(0,12)))
    acts.append((10.6,jsclick('.acx button','Practice')))
    pg_mv=lambda pg:pg.mouse.move(180,400)
    acts.append((0.1,pg_mv))
    run('academy',"http://localhost:8765/play.html",base,setup,acts,14.0)
