"""Génère les pages de leçons indexables (learn/ et fr/apprendre/) à partir de l'Academy du jeu.
Entrée : /tmp/seo/data.json (produit par extract.py). Sortie : dans le dépôt."""
import json,re,os,html,datetime
R='/home/claude/blackjack';SITE='https://cercle21.github.io'
D=json.load(open('/tmp/seo/data.json'))
IDS=['basics','table','edge','dealer','hard','soft','pairs','double','surr','euro','count','tc','index','systems','beyond','mind','etiquette','books']
SL={'en':['how-to-play-blackjack','blackjack-table-rules','blackjack-house-edge','dealer-bust-chances','basic-strategy-hard-hands','basic-strategy-soft-hands','when-to-split-pairs','when-to-double-down','surrender-and-insurance','european-blackjack-no-hole-card','how-to-count-cards','true-count-and-bet-sizing','illustrious-18-fab-4','card-counting-systems','advantage-play','blackjack-myths-and-money','blackjack-table-etiquette','best-blackjack-books'],
 'fr':['comment-jouer-au-blackjack','regles-de-la-table','avantage-du-casino','chances-de-saut-du-croupier','strategie-de-base-mains-dures','strategie-de-base-mains-souples','quand-separer-les-paires','quand-doubler','abandon-et-assurance','blackjack-europeen','compter-les-cartes','true-count-et-mises','illustrious-18-fab-4','systemes-de-comptage','jeu-avantage','mythes-et-gestion-argent','etiquette-a-la-table','livres-de-blackjack']}
DIR={'en':'learn','fr':'fr/apprendre'};CHART={'en':'blackjack-strategy-chart','fr':'tableau-strategie-blackjack'}
TX={'en':dict(lang='en',acad='Blackjack Academy',learn='Learn blackjack',home='Home',play='Play free',cta_t='Practise this at the table',cta_p='Play free with the coach: before every decision it shows the right move, and why. No ads, no account, no real money.',cta_b='Play now — free',prev='Previous',next='Next',all='All lessons',
   idx_t='Learn blackjack: the free course',idx_h='Learn blackjack, from the rules to card counting',idx_p='A free course in 18 short lessons, written in plain words: the rules, basic strategy for every hand, card counting with Hi-Lo, the true count and index plays. Every lesson comes with practice at a real table, with a coach.',
   chart_t='Blackjack basic strategy chart',chart_h='Blackjack basic strategy chart',chart_p='The complete basic strategy for 6 decks, dealer stands on soft 17: what to do with every hand against every dealer card. Two versions: American rules (hole card, late surrender) and European rules (no hole card).',
   am='American rules',eu='European rules (no hole card)',foot='Cercle 21 – Blackjack Academy · 18+ · A free simulation for learning: no real money, nothing to win.',other='Français',lesson='Lesson',of='of'),
 'fr':dict(lang='fr',acad='Blackjack Academy',learn='Apprendre le blackjack',home='Accueil',play='Jouer',cta_t='Mettez-le en pratique à la table',cta_p='Jouez gratuitement avec le coach : avant chaque décision, il montre le bon coup et explique pourquoi. Sans pub, sans compte, sans argent réel.',cta_b='Jouer maintenant — gratuit',prev='Précédente',next='Suivante',all='Toutes les leçons',
   idx_t='Apprendre le blackjack : le cours gratuit',idx_h='Apprendre le blackjack, des règles au comptage des cartes',idx_p='Un cours gratuit en 18 leçons courtes, en mots simples : les règles, la stratégie de base pour chaque main, le comptage Hi-Lo, le true count et les écarts de stratégie. Chaque leçon se met en pratique à une vraie table, avec un coach.',
   chart_t='Tableau de stratégie de base au blackjack',chart_h='Tableau de stratégie de base au blackjack',chart_p='La stratégie de base complète pour 6 jeux, croupier qui reste sur 17 souple : que faire avec chaque main contre chaque carte du croupier. Deux versions : règles américaines (carte cachée, abandon) et européennes (sans carte cachée).',
   am='Règles américaines',eu='Règles européennes (sans carte cachée)',foot='Cercle 21 – Blackjack Academy · 18+ · Une simulation gratuite pour apprendre : aucun argent réel, rien à gagner.',other='English',lesson='Leçon',of='sur')}
CSS=D['css']+"""
.acx{position:static!important;inset:auto!important;z-index:auto!important;display:block!important;overscroll-behavior:auto}
"""
PAGE_CSS="""@font-face{font-family:"Inter";font-weight:400;font-display:swap;src:url(/fonts/inter-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Inter";font-weight:600;font-display:swap;src:url(/fonts/inter-latin-600-normal.woff2) format("woff2")}
@font-face{font-family:"Libre Baskerville";font-weight:700;font-display:swap;src:url(/fonts/libre-baskerville-latin-700-normal.woff2) format("woff2")}
@font-face{font-family:"Libre Baskerville";font-weight:400;font-display:swap;src:url(/fonts/libre-baskerville-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Cinzel";font-weight:600;font-display:swap;src:url(/fonts/cinzel-latin-600-normal.woff2) format("woff2")}
*{box-sizing:border-box}html{background:#12061a;color:#ece4f2}body{margin:0;font:400 17px/1.65 Inter,system-ui,sans-serif}
a{color:#e9c46e}.wrap{max-width:780px;margin:0 auto;padding:0 18px}
.top{position:sticky;top:0;z-index:5;background:rgba(18,6,26,.92);backdrop-filter:blur(8px);border-bottom:1px solid rgba(233,196,110,.2)}
.top .wrap{display:flex;align-items:center;gap:12px;height:58px}
.brand{font:600 19px "Cinzel",serif;letter-spacing:.14em;color:#e9c46e;text-decoration:none;margin-right:auto}
.top a.l{font:600 13px Inter,sans-serif;color:#d9cbe6;text-decoration:none}
.pbtn{display:inline-block;padding:9px 16px;border-radius:12px;background:linear-gradient(180deg,#f6dc95,#d6a849 55%,#b9862f);color:#2a1806!important;font:700 15px "Libre Baskerville",serif;text-decoration:none;white-space:nowrap}
.crumbs{margin:26px 0 8px;font:600 13px Inter,sans-serif;color:#b7a9c4}.crumbs a{color:#b7a9c4}
h1{margin:0 0 6px;font:700 clamp(28px,6vw,40px)/1.2 "Libre Baskerville",serif;color:#fff}
.dek{margin:0 0 22px;color:#d9cbe6;font-size:18px}
article.acx{border-radius:22px;padding:22px 22px 8px;margin-bottom:26px;box-shadow:0 20px 50px rgba(0,0,0,.45);font-size:17px}
.cta{margin:10px 0 28px;padding:24px;border-radius:20px;background:linear-gradient(160deg,rgba(90,40,120,.55),rgba(30,10,45,.9));border:1px solid rgba(233,196,110,.45)}
.cta b{display:block;font:700 22px "Libre Baskerville",serif;color:#f3e3b8;margin-bottom:6px}.cta p{margin:0 0 16px;color:#d9cbe6}
.pn{display:flex;gap:12px;justify-content:space-between;margin:0 0 30px}.pn a{flex:1;padding:14px 16px;border-radius:14px;border:1px solid rgba(233,196,110,.35);text-decoration:none;color:#f3e3b8;background:rgba(255,255,255,.04)}
.pn a small{display:block;color:#b7a9c4;font-size:12px;letter-spacing:.06em;text-transform:uppercase}.pn a.n{text-align:right}
.mods{margin:24px 0 30px}.mods h2{font:700 22px "Libre Baskerville",serif;color:#f3e3b8;margin:28px 0 10px}
.mods ol{list-style:none;padding:0;margin:0}.mods li a{display:block;padding:12px 14px;margin:8px 0;border-radius:14px;background:rgba(255,255,255,.045);border:1px solid rgba(233,196,110,.2);text-decoration:none;color:#fff}
.mods li a span{display:block;color:#b7a9c4;font-size:14px}
footer{padding:28px 0 40px;border-top:1px solid rgba(255,255,255,.08);color:#b7a9c4;font-size:13px;text-align:center}
.acx .chart{width:100%}"""
os.makedirs(f'{R}/learn',exist_ok=True)
open(f'{R}/learn/learn.css','w').write(PAGE_CSS+"\n"+CSS)
strip=lambda h:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',h))).strip()
def desc(h,n=158):
    m=re.search(r'<p class="lead">(.*?)</p>',h,re.S);t=strip(m.group(1) if m else h)
    return t if len(t)<=n else t[:n-1].rsplit(' ',1)[0]+'…'
def url(lg,slug=None): return f"{SITE}/{DIR[lg]}/"+(f"{slug}/" if slug else '')
def page(lg,slug,title,h1,dek,body,crumbs,alt,extra_ld=None,descr=None):
    T=TX[lg];o='fr' if lg=='en' else 'en'
    ld=[{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":u} for i,(n,u) in enumerate(crumbs)]}]
    if extra_ld: ld.append(extra_ld)
    cr=' › '.join(f'<a href="{u.replace(SITE,"")}">{html.escape(n)}</a>' for n,u in crumbs[:-1])
    d=html.escape(descr or dek)
    return f"""<!doctype html><html lang="{lg}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="{d}">
<link rel="canonical" href="{url(lg,slug)}"><link rel="alternate" hreflang="{lg}" href="{url(lg,slug)}"><link rel="alternate" hreflang="{o}" href="{alt}">
<meta name="theme-color" content="#12061a"><link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="article"><meta property="og:site_name" content="Cercle 21"><meta property="og:title" content="{html.escape(h1)}"><meta property="og:description" content="{d}"><meta property="og:url" content="{url(lg,slug)}"><meta property="og:image" content="{SITE}/img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/learn/learn.css">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
</head><body>
<header class="top"><div class="wrap"><a class="brand" href="/">CERCLE 21</a><a class="l" href="{alt.replace(SITE,'')}">{T['other']}</a><a class="pbtn" href="/play.html">{T['play']}</a></div></header>
<main class="wrap"><nav class="crumbs">{cr}</nav><h1>{html.escape(h1)}</h1><p class="dek">{dek}</p>
{body}
</main><footer class="wrap"><p>{T['foot']}</p><p><a href="/">{T['home']}</a> · <a href="/{DIR[lg]}/">{T['all']}</a> · <a href="/{DIR[lg]}/{CHART[lg]}/">{T['chart_h']}</a></p></footer></body></html>"""
def cta(lg): T=TX[lg];return f'<div class="cta"><b>{T["cta_t"]}</b><p>{T["cta_p"]}</p><a class="pbtn" href="/play.html">{T["cta_b"]}</a></div>'
today=datetime.date.today().isoformat();urls=[]
for lg in ['en','fr']:
    T=TX[lg];o='fr' if lg=='en' else 'en';L=D[lg];home=(T['home'],SITE+'/');lroot=(T['learn'],url(lg))
    mods=[];cur=None
    for i,les in enumerate(L):
        slug=SL[lg][i];mod=re.sub(r'^\d+\s*·\s*','',les['crumb']).strip()
        if mod!=cur: mods.append((mod,[]));cur=mod
        mods[-1][1].append((slug,les['t'],desc(les['html'],110)))
        pv=f'<a href="/{DIR[lg]}/{SL[lg][i-1]}/"><small>‹ {T["prev"]}</small>{html.escape(L[i-1]["t"])}</a>' if i else '<span></span>'
        nx=f'<a class="n" href="/{DIR[lg]}/{SL[lg][i+1]}/"><small>{T["next"]} ›</small>{html.escape(L[i+1]["t"])}</a>' if i<17 else f'<a class="n" href="/{DIR[lg]}/{CHART[lg]}/"><small>{T["next"]} ›</small>{html.escape(T["chart_h"])}</a>'
        body=f'<article class="acx">{les["html"]}</article>{cta(lg)}<nav class="pn">{pv}{nx}</nav>'
        title=f'{les["t"]} | {T["acad"]} – Cercle 21'
        ld={"@context":"https://schema.org","@type":"Article","headline":les['t'],"description":desc(les['html']),"inLanguage":lg,"author":{"@type":"Person","name":"Sébastien"},"publisher":{"@type":"Organization","name":"Cercle 21","logo":{"@type":"ImageObject","url":SITE+"/icon-512.png"}},"image":SITE+"/img/og.jpg","mainEntityOfPage":url(lg,slug),"isPartOf":{"@type":"Course","name":T['idx_t'],"url":url(lg)}}
        dek=f'{T["lesson"]} {i+1} {T["of"]} 18 · {html.escape(mod)}'
        p=page(lg,slug,title,les['t'],dek,body,[home,lroot,(les['t'],url(lg,slug))],url(o,SL[o][i]),ld,desc(les['html']))
        os.makedirs(f'{R}/{DIR[lg]}/{slug}',exist_ok=True);open(f'{R}/{DIR[lg]}/{slug}/index.html','w').write(p);urls.append((url(lg,slug),url(o,SL[o][i]),lg,o))
    # tableau de stratégie
    ch=D[lg+'_charts'];body=f'<article class="acx"><h3>{T["am"]}</h3>{ch["0"]}<h3>{T["eu"]}</h3>{ch["1"]}</article>{cta(lg)}'
    p=page(lg,CHART[lg],f'{T["chart_t"]} (6 decks, S17) – Cercle 21' if lg=='en' else f'{T["chart_t"]} (6 jeux) – Cercle 21',T['chart_h'],T['chart_p'],body,[home,lroot,(T['chart_h'],url(lg,CHART[lg]))],url(o,CHART[o]))
    os.makedirs(f'{R}/{DIR[lg]}/{CHART[lg]}',exist_ok=True);open(f'{R}/{DIR[lg]}/{CHART[lg]}/index.html','w').write(p);urls.append((url(lg,CHART[lg]),url(o,CHART[o]),lg,o))
    # index du cours
    lst=''.join(f'<h2>{i+1}. {html.escape(m)}</h2><ol>'+''.join(f'<li><a href="/{DIR[lg]}/{s}/">{html.escape(t)}<span>{html.escape(dd)}</span></a></li>' for s,t,dd in ls)+'</ol>' for i,(m,ls) in enumerate(mods))
    lst+=f'<h2>{html.escape(T["chart_h"])}</h2><ol><li><a href="/{DIR[lg]}/{CHART[lg]}/">{html.escape(T["chart_h"])}<span>{html.escape(T["chart_p"][:110])}…</span></a></li></ol>'
    ld={"@context":"https://schema.org","@type":"Course","name":T['idx_t'],"description":T['idx_p'],"inLanguage":lg,"provider":{"@type":"Organization","name":"Cercle 21","sameAs":SITE},"isAccessibleForFree":True}
    p=page(lg,None,f'{T["idx_t"]} | Cercle 21',T['idx_h'],T['idx_p'],f'{cta(lg)}<div class="mods">{lst}</div>',[home,(T['learn'],url(lg))],url(o),ld)
    os.makedirs(f'{R}/{DIR[lg]}',exist_ok=True);open(f'{R}/{DIR[lg]}/index.html','w').write(p);urls.append((url(lg),url(o),lg,o))
sm=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    f'<url><loc>{SITE}/</loc><lastmod>{today}</lastmod></url>',f'<url><loc>{SITE}/play.html</loc><lastmod>{today}</lastmod></url>']
for u,a,lg,o in urls: sm.append(f'<url><loc>{u}</loc><lastmod>{today}</lastmod><xhtml:link rel="alternate" hreflang="{lg}" href="{u}"/><xhtml:link rel="alternate" hreflang="{o}" href="{a}"/></url>')
sm.append('</urlset>');open(f'{R}/sitemap.xml','w').write('\n'.join(sm))
open(f'{R}/robots.txt','w').write(f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n")
print(len(urls),'pages')
