import urllib.parse
from playwright.sync_api import sync_playwright
P={'intro':('Introducing','<em>Cercle 21</em><br>Blackjack Academy','A free blackjack table that teaches you to play like a pro.'),
'promise':('The promise','Just the game.','Free · No ads · No account · No real money<br>Runs in your browser, installs like an app.'),
'table':('A real table','Six decks.<br><em>Casino rules.</em>','Tap to hit · swipe to stand<br>swipe up to double'),
'coach':('The coach','The right move.<br><em>Every hand.</em>','…and why, in plain words.'),
'count':('Card counting','See <em>the count.</em>','Hi-Lo running count, true count<br>and the index plays.'),
'academy':('The Academy','From beginner<br><em>to card counter.</em>','18 lessons in English or French,<br>strategy charts and drills.'),
'multi':('Play together','Friends,<br><em>or the world.</em>','Private tables by link.<br>Public tables with anyone.'),
'share':('Share','Big win?<br><em>Show it off.</em>','A share card in one tap.')}
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={"width":1920,"height":1080})
    for n,(k,h,s) in P.items():
        pg.goto("http://localhost:8765/tools/trailer-plates.html?"+urllib.parse.urlencode({'k':k,'h':h,'s':s}));pg.wait_for_function("window.R==1")
        pg.locator(".f").screenshot(path=f"/tmp/trailer/pl-{n}.png",omit_background=True)
    pg.goto("http://localhost:8765/tools/trailer-plates.html?end");pg.wait_for_function("window.R==1");pg.locator(".f").screenshot(path="/tmp/trailer/pl-outro.png")
    b.close()
print('ok')
