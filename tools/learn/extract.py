import json
from playwright.sync_api import sync_playwright
out={}
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    for lg in ['en','fr']:
        ctx=b.new_context(viewport={"width":420,"height":900},service_workers="block")
        ctx.add_init_script(f"localStorage.setItem('bj-lang','{lg}');localStorage.removeItem('bj-acad')")
        pg=ctx.new_page();pg.goto("http://localhost:8765/play.html");pg.wait_for_timeout(1500);pg.click("#acad");pg.wait_for_timeout(1200)
        if lg=='en': out['css']=pg.evaluate("[...document.querySelectorAll('style')].map(s=>s.textContent).find(t=>t.includes('.acx'))")
        pg.click("#go1");pg.wait_for_timeout(500);L=[]
        for i in range(18):
            d=pg.evaluate("""(()=>{const h=[...document.querySelectorAll('.acx h2')].pop();const c=h.parentElement.cloneNode(true);
              c.querySelectorAll('.bar').forEach(e=>e.remove());const cr=c.querySelector('.crumb');const crumb=cr?cr.textContent:'';if(cr)cr.remove();const t=c.querySelector('h2').textContent;c.querySelector('h2').remove();
              return {crumb,t,html:c.innerHTML.trim()}})()""")
            L.append(d);pg.evaluate("document.getElementById('nx').click()");pg.wait_for_timeout(300)
        out[lg]=L
        # tableaux de stratégie
        pg.evaluate("document.querySelectorAll('.acx .seg2.tabs button')[1].click()");pg.wait_for_timeout(400)
        lab='Strategy charts' if lg=='en' else 'Tableaux de stratégie'
        pg.evaluate("(l)=>{const b=[...document.querySelectorAll('.acx button')].find(e=>e.textContent.includes(l));b.click()}",lab);pg.wait_for_timeout(600)
        ch={}
        for e in ['0','1']:
            pg.evaluate("(e)=>{const b=document.querySelector('.acx .seg2 button[data-e=\"'+e+'\"]');if(b)b.click()}",e);pg.wait_for_timeout(400)
            ch[e]=pg.evaluate("""(()=>{const s=document.querySelector('.acx .seg2[class]:not(.tabs)');const c=s.parentElement.cloneNode(true);c.querySelector('.seg2').remove();return c.innerHTML.trim()})()""")
        out[lg+'_charts']=ch
        ctx.close()
    b.close()
json.dump(out,open('/tmp/seo/data.json','w'),ensure_ascii=False)
print({k:(len(v) if isinstance(v,(list,dict,str)) else v) for k,v in out.items()})
print([l['t'] for l in out['en']][:18]);print(out['en'][4]['crumb'],len(out['en'][4]['html']))
