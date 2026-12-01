/* Blackjack Academy — lessons (the "Blackjack Bible"), strategy charts, drills and the table coach.
   Loaded on demand from the title screen. Uses the game's own strategy engine through window.BJ,
   so the lessons, the charts, the drills and the coach at the table always agree. */
(() => {
const BJ = window.BJ;
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const SUITS = ['S', 'H', 'D', 'C'], TENS = ['10', 'J', 'Q', 'K'];
const rankOf = v => v === 11 ? 'A' : v === 10 ? pick(TENS) : String(v);
const upLabel = u => u === 11 ? 'A' : String(u);
const ACT = { hit: 'Hit', stand: 'Stand', double: 'Double', split: 'Split', surr: 'Surrender' };

/* ---------------- styles ---------------- */
const css = `
.acx{position:fixed;inset:0;z-index:8;background:radial-gradient(120% 80% at 50% 0%,#0f5a33 0%,#073a1f 55%,#04240f 100%);color:#f1ead6;font:400 15px/1.55 Inter,system-ui,sans-serif;display:flex;flex-direction:column;overscroll-behavior:contain}
.acx *{box-sizing:border-box}
.acx-h{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 10px;border-bottom:1px solid rgba(227,194,122,.28);background:rgba(3,20,10,.55);backdrop-filter:blur(6px)}
.acx-h h1{flex:1;margin:0;font:700 18px "Libre Baskerville",Georgia,serif;color:#f6dc95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.acx-ib{width:44px;height:44px;border:0;border-radius:12px;background:rgba(255,255,255,.06);color:#f6dc95;font:600 20px Inter,sans-serif;cursor:pointer;display:grid;place-items:center}
.acx-ib[hidden]{display:none}
.acx-b{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:16px 16px calc(28px + env(safe-area-inset-bottom))}
.acx-w{max-width:640px;margin:0 auto}
.acx h2{font:700 22px/1.25 "Libre Baskerville",Georgia,serif;color:#f6dc95;margin:4px 0 12px}
.acx h3{font:700 16px "Libre Baskerville",Georgia,serif;color:#e3c27a;margin:22px 0 8px}
.acx p{margin:0 0 12px}
.acx ul,.acx ol{margin:0 0 12px;padding-left:20px}.acx li{margin:4px 0}
.acx b{color:#fff}
.acx .lead{font-size:16px;color:#fff6dd}
.acx .tip{border-left:3px solid #e3c27a;background:rgba(227,194,122,.1);padding:10px 12px;border-radius:0 10px 10px 0;margin:14px 0}
.acx .tip b{color:#f6dc95}
.acx .warn{border-left-color:#ff9a7a;background:rgba(255,120,90,.1)}
.acx .cnt{border-left-color:#7fd1ff;background:rgba(127,209,255,.09)}
.acx table.t{width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:13.5px}
.acx table.t th,.acx table.t td{padding:7px 8px;border-bottom:1px solid rgba(255,255,255,.1);text-align:left;vertical-align:top}
.acx table.t th{color:#e3c27a;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.04em}
.acx table.t td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.acx .sec{font:700 12px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:rgba(227,194,122,.85);margin:22px 0 10px}
.acx .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.acx .tile{border:1px solid rgba(227,194,122,.35);background:rgba(3,20,10,.45);border-radius:14px;padding:14px;cursor:pointer;color:inherit;text-align:left;font:inherit;min-height:92px;display:flex;flex-direction:column;gap:4px}
.acx .tile:active{transform:scale(.98)}
.acx .tile .k{font:700 15px "Libre Baskerville",Georgia,serif;color:#f6dc95}
.acx .tile .d{font-size:12.5px;color:rgba(241,234,214,.72);line-height:1.4}
.acx .lst{display:grid;gap:8px}
.acx .row{display:flex;align-items:center;gap:12px;border:1px solid rgba(255,255,255,.1);background:rgba(3,20,10,.4);border-radius:12px;padding:12px 14px;cursor:pointer;color:inherit;font:inherit;text-align:left;width:100%}
.acx .row .no{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:rgba(227,194,122,.16);color:#f6dc95;font:700 13px Inter,sans-serif;flex:none}
.acx .row.done .no{background:#2fa860;color:#fff}
.acx .row .tt{flex:1}.acx .row .tt b{display:block;font-weight:600;color:#fff}.acx .row .tt small{color:rgba(241,234,214,.65);font-size:12.5px}
.acx .btn{min-height:48px;border:0;border-radius:14px;background:linear-gradient(180deg,#f6dc95,#d6a849 55%,#b9862f);color:#2a1806;font:700 15px Inter,sans-serif;cursor:pointer;padding:0 18px}
.acx .btn.ghost{background:rgba(255,255,255,.07);color:#f6dc95;border:1px solid rgba(227,194,122,.45)}
.acx .btn:disabled{opacity:.35}
.acx .bar{display:flex;gap:10px;margin-top:18px}.acx .bar .btn{flex:1}
.acx .seg2{display:inline-grid;grid-auto-flow:column;gap:4px;padding:4px;border-radius:12px;background:rgba(0,0,0,.3);border:1px solid rgba(227,194,122,.35);margin-bottom:12px}
.acx .seg2 button{min-height:36px;border:0;border-radius:9px;background:transparent;color:#e9dcc0;font:600 13px Inter,sans-serif;padding:0 12px;cursor:pointer}
.acx .seg2 button.on{background:#e3c27a;color:#23160a}
.acx .chart{width:100%;border-collapse:separate;border-spacing:2px;font:700 12px Inter,sans-serif;margin-bottom:6px;table-layout:fixed}
.acx .chart th{color:#e3c27a;font-size:11px;padding:4px 0}
.acx .chart th.rh{text-align:left;width:46px;color:#fff;font-size:12px}
.acx .chart td{text-align:center;padding:6px 0;border-radius:4px;color:#10140f}
.c-H{background:#f2efe6}.c-S{background:#f2c84b}.c-D{background:#5fc27a}.c-Ds{background:#9ad58a}.c-P{background:#7fb6f0}.c-R{background:#c9a3e6}.c-Ph{background:#b9d6f5}
.acx .legend{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:12px;margin:6px 0 16px}.acx .legend span{display:inline-flex;align-items:center;gap:6px}.acx .legend i{width:14px;height:14px;border-radius:3px;display:inline-block}
.acx .tbl{display:flex;justify-content:center;align-items:flex-end;gap:6px;margin:10px 0}
.acx canvas{position:static;inset:auto;z-index:auto;display:inline-block;touch-action:auto}
.acx .tbl canvas{border-radius:6px;box-shadow:0 6px 16px rgba(0,0,0,.45)}
.acx .felt{background:radial-gradient(120% 120% at 50% 30%,#17804e,#0b5a31);border:1px solid rgba(227,194,122,.35);border-radius:18px;padding:12px 10px 14px;text-align:center}
.acx .felt .lb{font:600 11px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.7)}
.acx .felt .tot{display:inline-block;margin-top:4px;padding:2px 10px;border-radius:10px;background:rgba(8,30,18,.85);color:#fff;font:700 13px Inter,sans-serif}
.acx .acts{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:12px}
.acx .acts button{min-height:52px;border-radius:12px;border:1px solid rgba(227,194,122,.5);background:rgba(3,20,10,.6);color:#fff;font:700 13px Inter,sans-serif;cursor:pointer;padding:0 2px}
.acx .acts button:disabled{opacity:.25}
.acx .acts button.ok{background:#2fa860;border-color:#2fa860}.acx .acts button.bad{background:#8e1630;border-color:#8e1630}
.acx .fb{margin-top:12px;border-radius:12px;padding:12px 14px;background:rgba(3,20,10,.55);border:1px solid rgba(255,255,255,.12)}
.acx .fb .v{font:700 15px "Libre Baskerville",Georgia,serif;margin-bottom:4px}
.acx .stats{display:flex;gap:8px;justify-content:center;margin-bottom:10px;font:600 12.5px Inter,sans-serif;color:rgba(241,234,214,.8)}
.acx .stats span{padding:4px 10px;border-radius:10px;background:rgba(0,0,0,.25)}
.acx .big{font:700 46px "Libre Baskerville",Georgia,serif;color:#fff;text-align:center;margin:6px 0}
.acx .step{display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0}
.acx .step button{width:58px;height:58px;border-radius:50%;border:1px solid rgba(227,194,122,.6);background:rgba(3,20,10,.6);color:#f6dc95;font:700 26px Inter,sans-serif;cursor:pointer}
.acx .opts4{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.acx .opts4 button{min-height:50px;border-radius:12px;border:1px solid rgba(227,194,122,.5);background:rgba(3,20,10,.6);color:#fff;font:700 15px Inter,sans-serif;cursor:pointer}
.acx .opts4 button.ok{background:#2fa860;border-color:#2fa860}.acx .opts4 button.bad{background:#8e1630;border-color:#8e1630}
.acx .prog{height:4px;border-radius:2px;background:rgba(255,255,255,.12);overflow:hidden;margin:6px 0 14px}.acx .prog i{display:block;height:100%;background:#e3c27a}
.acx .hero{border:1px solid rgba(227,194,122,.4);border-radius:18px;padding:16px;background:linear-gradient(160deg,rgba(227,194,122,.16),rgba(3,20,10,.4));margin-bottom:6px}
.acx .hero p{margin:6px 0 12px;color:rgba(241,234,214,.85);font-size:14px}
.acx .tags{display:flex;gap:4px;flex-wrap:wrap}.acx .tags span{min-width:34px;text-align:center;padding:4px 6px;border-radius:6px;font:700 12px Inter,sans-serif;background:rgba(255,255,255,.08)}
.acx .tags .p{background:#2fa860;color:#fff}.acx .tags .m{background:#8e1630;color:#fff}
`;

/* ---------------- the Blackjack Bible ---------------- */
const BUST = BJ.BUST;
const bustRows = [2,3,4,5,6,7,8,9,10,11].map(u => `<tr><td>${u === 11 ? 'Ace' : u}</td><td class="n">${BUST[u]}%</td><td>${u <= 6 ? 'Weak — a “bust card”' : u <= 9 ? 'Strong' : 'Very strong'}</td></tr>`).join('');
const i18Rows = BJ.I18.map(([a, u, i, m], k) => `<tr><td class="n">${k + 2}</td><td>${a === 'P10' ? '10,10' : a} vs ${u === 11 ? 'A' : u}</td><td>${m === 'hit' ? 'Hit' : m === 'split' ? 'Split' : m === 'double' ? 'Double' : 'Stand'}</td><td class="n">${m === 'hit' ? 'below ' : ''}${i > 0 ? '+' + i : i}</td></tr>`).join('');
const fabRows = BJ.FAB4.map(([a, u, i]) => `<tr><td>${a} vs ${u === 11 ? 'A' : u}</td><td>Surrender</td><td class="n">${i > 0 ? '+' + i : i}</td></tr>`).join('');

const CH = [
{ id: 'basics', t: 'The game in one minute', s: 'Goal, card values, hard and soft hands', b: `
<p class="lead">You play only against the dealer. The goal is simple: finish closer to 21 than the dealer without going over.</p>
<h3>Card values</h3>
<ul><li><b>2 to 10</b> count their face value.</li><li><b>J, Q, K</b> count 10 — together with the 10s they are the “ten-value” cards, almost a third of the shoe.</li><li><b>Ace</b> counts 1 or 11, whichever helps you.</li></ul>
<h3>Hard and soft hands</h3>
<p>A hand with an Ace counted as 11 is <b>soft</b>: A-6 is “soft 17”. A soft hand cannot bust with one more card, because the Ace simply drops back to 1. Any other hand is <b>hard</b>.</p>
<h3>Blackjack</h3>
<p>An Ace and a ten-value card as your first two cards is a <b>blackjack</b> (a “natural”). It beats any other 21 and pays <b>3 to 2</b>: a €10 bet wins €15.</p>
<h3>Your choices</h3>
<ul><li><b>Hit</b> — take a card.</li><li><b>Stand</b> — keep your total.</li><li><b>Double down</b> — double your bet and take exactly one more card.</li><li><b>Split</b> — turn a pair into two hands, with a second bet.</li><li><b>Surrender</b> — give up half your bet and leave the hand (American rules, first two cards only).</li><li><b>Insurance</b> — a side bet offered when the dealer shows an Ace.</li></ul>
<h3>Where the casino's edge comes from</h3>
<p>The dealer has no choices: he draws to 16 and stands on 17. You have all the choices — but you must act first. <b>If you bust, you lose immediately, even if the dealer busts afterwards.</b> That single rule is the house edge. Everything in this Academy is about winning back as much of it as possible.</p>
<div class="tip"><b>Coach tip.</b> The gestures in this game copy real casino hand signals: tapping the felt means “hit”, a sideways wave means “stand”.</div>` },

{ id: 'table', t: 'Reading this table', s: 'Rules of the game you play here', b: `
<p class="lead">Before you play anywhere, read the rules on the felt. They change the right strategy and the house edge.</p>
<table class="t"><tr><th>Rule</th><th>This table</th></tr>
<tr><td>Decks</td><td>6, reshuffled when the yellow cut card comes out (about 75% through the shoe)</td></tr>
<tr><td>Dealer soft 17</td><td>Stands on all 17s (“S17”) — good for you</td></tr>
<tr><td>Blackjack pays</td><td>3 to 2</td></tr><tr><td>Insurance pays</td><td>2 to 1</td></tr>
<tr><td>Double down</td><td>Any two cards, also after a split (“DAS”)</td></tr>
<tr><td>Splits</td><td>Up to 4 hands; split Aces get one card each</td></tr>
<tr><td>Surrender</td><td>Late surrender, after the dealer checks for blackjack</td></tr></table>
<h3>American vs European</h3>
<p>With <b>American rules</b> the dealer takes a hidden second card (the “hole card”) and peeks when he shows an Ace or a 10. If he has blackjack, the hand ends before you can put more money out.</p>
<p>With <b>European rules</b> there is no hole card: the dealer draws his second card after you have played. If he then makes blackjack, he wins <b>everything you have bet</b> — doubles and split hands included. Doubling is allowed on 9, 10 or 11 only, and there is no surrender. Lesson 10 shows how to adjust.</p>` },

{ id: 'edge', t: 'The house edge', s: 'What it is and which rules move it', b: `
<p class="lead">The house edge is the share of every bet the casino keeps on average, over many hands.</p>
<p>With perfect basic strategy, a 6-deck game where the dealer stands on soft 17, doubling after splits is allowed, blackjack pays 3 to 2 and late surrender is offered has a house edge of roughly <b>0.4%</b>. A typical player who plays by feel gives away several times more.</p>
<h3>How rules change the edge</h3>
<table class="t"><tr><th>Rule change</th><th class="n">House edge</th></tr>
<tr><td>Blackjack pays 6 to 5 instead of 3 to 2</td><td class="n">+1.39%</td></tr>
<tr><td>Dealer hits soft 17 (H17)</td><td class="n">+0.22%</td></tr>
<tr><td>No doubling after a split</td><td class="n">+0.14%</td></tr>
<tr><td>Doubling on 9–11 only</td><td class="n">+0.09%</td></tr>
<tr><td>No late surrender</td><td class="n">+0.08%</td></tr>
<tr><td>Re-splitting Aces allowed</td><td class="n">−0.08%</td></tr>
<tr><td>No hole card (European)</td><td class="n">+0.1 to 0.3%</td></tr>
<tr><td>8 decks instead of 1</td><td class="n">about +0.6%</td></tr></table>
<div class="tip warn"><b>The one rule to remember.</b> Never sit at a 6-to-5 table. That single change costs more than all the others together.</div>
<p>Effects are approximate and add up roughly. Fewer decks help a little; payout and dealer rules matter much more.</p>` },

{ id: 'dealer', t: "The dealer's weak spot", s: 'Bust chances by upcard', b: `
<p class="lead">The dealer's upcard tells you how likely he is to bust. Basic strategy is built on this table.</p>
<table class="t"><tr><th>Dealer shows</th><th class="n">Busts</th><th></th></tr>${bustRows}</table>
<p>Figures for 6 decks, dealer standing on soft 17; for a 10 or an Ace they assume he does not have blackjack.</p>
<h3>Stiff hands</h3>
<p>Hard 12 to 16 are “stiffs”: one ten-value card busts them. Against a <b>bust card (2–6)</b> you stand on most stiffs and let the dealer take the risk. Against <b>7 to Ace</b> the dealer usually makes 17 or more, so standing on a stiff loses more often than hitting.</p>
<div class="tip"><b>History.</b> In <i>Beat the Dealer</i> (1962) Edward Thorp offered a simple version: if the dealer shows 2 to 6, never risk busting; if he shows 7 to Ace, play like the dealer. Basic strategy is the refined, computer-proven version of that idea.</div>` },

{ id: 'hard', t: 'Basic strategy: hard hands', s: 'The core rules, and why', b: `
<p class="lead">Basic strategy is the mathematically best play for every hand, given only your cards and the dealer's upcard.</p>
<table class="t"><tr><th>Your hand</th><th>Play</th></tr>
<tr><td>8 or less</td><td>Always hit</td></tr>
<tr><td>9</td><td>Double against 3–6, otherwise hit</td></tr>
<tr><td>10</td><td>Double against 2–9, otherwise hit</td></tr>
<tr><td>11</td><td>Double against 2–10, hit against an Ace</td></tr>
<tr><td>12</td><td>Stand against 4–6, otherwise hit</td></tr>
<tr><td>13–16</td><td>Stand against 2–6, hit against 7–Ace</td></tr>
<tr><td>17 or more</td><td>Always stand</td></tr></table>
<p>Exceptions with surrender: give up 16 against 9, 10 or Ace, and 15 against a 10 (lesson 9).</p>
<h3>Why hit 12 against a 2 or 3?</h3>
<p>Only the ten-value cards — about 31% of the shoe — can bust a 12, and a dealer 2 or 3 busts less often than a 4, 5 or 6. Against 2 and 3 the small gain from improving outweighs that risk.</p>
<div class="tip"><b>Memory hook.</b> “Stiffs stand against bust cards — except 12 against 2 and 3.”</div>
<div class="tip"><b>Common mistake.</b> Standing on 16 against a 10 because “I'll probably bust”. You will lose more often by standing — or, better, surrender it when you can.</div>` },

{ id: 'soft', t: 'Soft hands', s: 'Use the flexible Ace', b: `
<p class="lead">A soft hand can't bust with one card. That makes it the perfect hand to double when the dealer is weak.</p>
<table class="t"><tr><th>Your hand</th><th>Play</th></tr>
<tr><td>A-2, A-3 (soft 13–14)</td><td>Double against 5–6, otherwise hit</td></tr>
<tr><td>A-4, A-5 (soft 15–16)</td><td>Double against 4–6, otherwise hit</td></tr>
<tr><td>A-6 (soft 17)</td><td>Double against 3–6, otherwise hit</td></tr>
<tr><td>A-7 (soft 18)</td><td>Double against 3–6, stand against 2, 7, 8, hit against 9, 10, Ace</td></tr>
<tr><td>A-8, A-9</td><td>Always stand</td></tr></table>
<p>If you can no longer double (after a hit), play the double cells as “hit” — except soft 18, which stands.</p>
<div class="tip warn"><b>The soft 17 trap.</b> Never stand on soft 17. The dealer must reach 17 anyway, so 17 can at best tie; you cannot bust by taking a card.</div>
<div class="tip"><b>Soft 18 is tricky.</b> It is a winning hand against weak cards — so double for more money — but an underdog against 9, 10 and Ace, where you hit.</div>` },

{ id: 'pairs', t: 'Splitting pairs', s: 'Always, never and sometimes', b: `
<table class="t"><tr><th>Pair</th><th>Play</th></tr>
<tr><td><b>A-A</b></td><td>Always split</td></tr><tr><td><b>8-8</b></td><td>Always split</td></tr>
<tr><td>10-10</td><td>Never split — stand on 20</td></tr><tr><td>5-5</td><td>Never split — play it as a 10 (double against 2–9)</td></tr>
<tr><td>9-9</td><td>Split against 2–6, 8, 9; stand against 7, 10, Ace</td></tr>
<tr><td>7-7</td><td>Split against 2–7, otherwise hit</td></tr><tr><td>6-6</td><td>Split against 2–6, otherwise hit</td></tr>
<tr><td>4-4</td><td>Split against 5–6 (with double after split), otherwise hit</td></tr>
<tr><td>2-2, 3-3</td><td>Split against 2–7, otherwise hit</td></tr></table>
<h3>The logic</h3>
<ul><li><b>Aces:</b> two hands starting from 11 are worth far more than one soft 12.</li>
<li><b>Eights:</b> 16 is the worst hand in the game. Splitting 8s against a 10 still often loses — but it loses less than playing 16.</li>
<li><b>9s against a 7:</b> the dealer will most often end on 17, which your 18 already beats.</li>
<li><b>Small pairs against weak cards:</b> splitting puts more money on the table exactly when the dealer is likely to bust.</li></ul>
<div class="tip"><b>Coach tip.</b> “Doubling after split” is what makes splitting 2s, 3s, 4s and 6s profitable. Without it, split those less often.</div>` },

{ id: 'double', t: 'Doubling down', s: 'Put more money out at the right time', b: `
<p class="lead">You double when you are the favourite and one card is enough — usually when the dealer is weak.</p>
<ul><li><b>11</b> is the best double in the game: every ten-value card gives you 21.</li>
<li><b>10</b> is almost as good; skip it only against 10 and Ace.</li>
<li><b>9</b> doubles only against the weakest cards, 3 to 6.</li>
<li><b>Soft 13 to 18</b> double against weak cards: you can't bust, and the dealer busts often.</li></ul>
<p>A double gets exactly one card. That is why you never double 12 or more (too likely to bust or stay low) and rarely double against strong upcards.</p>
<div class="tip"><b>Don't be shy.</b> Players lose a lot of value by not doubling when the chart says so. A correct double is a bet where you have the advantage — make it big.</div>` },

{ id: 'surr', t: 'Surrender and insurance', s: 'The two most misunderstood options', b: `
<h3>Late surrender</h3>
<p>After the dealer checks for blackjack, you may give up half your bet on your first two cards. Use it only for the worst hands:</p>
<ul><li>Hard <b>16</b> against 9, 10 or Ace (but split 8-8).</li><li>Hard <b>15</b> against a 10.</li></ul>
<p>These hands win so rarely that losing half every time costs less than playing them out.</p>
<h3>Insurance</h3>
<p>When the dealer shows an Ace you can bet half your stake that he has blackjack; it pays 2 to 1. To break even you need a ten underneath more than one time in three.</p>
<p>In a fresh 6-deck shoe with an Ace showing, 96 of the 311 unseen cards are tens: <b>30.9%</b>. Insurance therefore loses about <b>7.4%</b> of what you put on it.</p>
<div class="tip warn"><b>Even money</b> (taking 1 to 1 for your blackjack when the dealer shows an Ace) is exactly the same bet as insurance. Decline it too.</div>
<div class="tip cnt"><b>Counter's exception.</b> When the true count is +3 or higher, enough low cards are gone that insurance becomes profitable. It is the single most valuable count play (lesson 13).</div>` },

{ id: 'euro', t: 'European rules (no hole card)', s: 'Adjust against a 10 or an Ace', b: `
<p class="lead">Without a hole card the dealer can still make blackjack after you have doubled or split — and take all of it.</p>
<p>So against a <b>10 or an Ace</b>, avoid putting extra money out:</p>
<ul><li>Don't double 10 or 11 — just hit.</li><li>Don't split 8-8 — play it as a hard 16 (there is no surrender, so hit).</li><li>Split Aces against a 10, but not against an Ace.</li></ul>
<p>Against 2 to 9 play normal basic strategy, remembering you may only double on 9, 10 or 11.</p>
<p>No-hole-card rules cost the player roughly 0.1 to 0.3% compared with American rules.</p>
<div class="tip"><b>In this game.</b> Switch to European rules on the title screen; the coach and the charts adjust automatically.</div>` },

{ id: 'count', t: 'Card counting: why it works', s: 'The Hi-Lo count', b: `
<p class="lead">Blackjack has memory: cards that have been played are gone until the shuffle. Tracking them tells you when the remaining shoe favours you.</p>
<h3>Tens and Aces are your friends</h3>
<ul><li>More blackjacks — and yours pay 3 to 2, the dealer's only take your bet.</li><li>The dealer busts his stiff hands more often, because he must hit them.</li><li>Your doubles on 10 and 11 succeed more.</li><li>Insurance becomes a good bet.</li></ul>
<p>Small cards (2 to 6) help the dealer complete his stiffs. Their removal helps you.</p>
<h3>The Hi-Lo count</h3>
<div class="tags"><span class="p">2 +1</span><span class="p">3 +1</span><span class="p">4 +1</span><span class="p">5 +1</span><span class="p">6 +1</span><span>7 0</span><span>8 0</span><span>9 0</span><span class="m">10 −1</span><span class="m">A −1</span></div>
<p style="margin-top:10px">Start at 0 after the shuffle and add each card's value as it appears: that is the <b>running count</b>. The system is balanced: a full deck counts back to 0.</p>
<div class="tip"><b>Practice routine.</b> Count down a deck and aim for under 25 seconds without errors. Count pairs of cards that cancel (a King and a 5) as zero at a glance. Use the Count drill, then turn on the Hi-Lo display at the table and check yourself.</div>
<div class="tip warn"><b>Legal, but not welcome.</b> Counting in your head is legal. Using any device is illegal. Casinos may still refuse your bets or ask you to leave.</div>` },

{ id: 'tc', t: 'True count and bet sizing', s: 'From count to money', b: `
<h3>True count</h3>
<p>A running count of +6 means much more with one deck left than with five. Divide by the decks remaining (estimate them from the discard tray):</p>
<p style="text-align:center"><b>True count = running count ÷ decks remaining</b><br>Example: +9 with 3 decks left → true count +3.</p>
<h3>What it's worth</h3>
<p>A common rule of thumb: each point of true count moves the edge by about half a percent. Starting from about −0.4% off the top, you break even around +1 and have roughly +1% at +3.</p>
<h3>A simple bet ramp (6 decks)</h3>
<table class="t"><tr><th>True count</th><th class="n">Bet</th></tr><tr><td>+1 or less</td><td class="n">1 unit</td></tr><tr><td>+2</td><td class="n">2 units</td></tr><tr><td>+3</td><td class="n">4 units</td></tr><tr><td>+4</td><td class="n">6 units</td></tr><tr><td>+5 and up</td><td class="n">8 units</td></tr></table>
<h3>Bankroll and risk</h3>
<p>Even with an edge the swings are large. A common guideline is a bankroll of at least 300–500 times your minimum bet. The <b>Kelly criterion</b> sizes each bet in proportion to your current edge; many professionals bet half of it to cut the risk of ruin.</p>
<div class="tip"><b>Penetration matters.</b> The deeper the cut card, the more often high counts appear. A shoe cut at 75% is playable; at 50% it barely is.</div>
<div class="tip cnt"><b>Wonging.</b> Watching a table from behind and joining only when the count rises (Stanford Wong's idea) avoids most negative hands. Many casinos forbid mid-shoe entry for that reason.</div>` },

{ id: 'index', t: 'Index plays: Illustrious 18 & Fab 4', s: 'When the count changes the play', b: `
<p class="lead">At some counts, basic strategy is no longer best. The “index” is the true count at which you change your play.</p>
<p>Don Schlesinger's <b>Illustrious 18</b> (1986) are the most valuable changes for Hi-Lo. Insurance alone is worth over a third of the total gain, and the top three — insurance, 16 vs 10 and 15 vs 10 — nearly 60%.</p>
<table class="t"><tr><th>#</th><th>Hand</th><th>Play</th><th class="n">True count</th></tr><tr><td class="n">1</td><td>Insurance</td><td>Take it</td><td class="n">+3</td></tr>${i18Rows}</table>
<p>Read: “16 vs 10 — stand at 0 or more”, and “13 vs 2 — hit below −1”. Values for 6 decks, dealer standing on soft 17.</p>
<h3>The Fab 4 (with surrender)</h3>
<table class="t"><tr><th>Hand</th><th>Play</th><th class="n">True count</th></tr>${fabRows}</table>
<div class="tip cnt"><b>Live practice.</b> Turn on Coach mode and the Hi-Lo count in Options: when the true count reaches an index, the coach shows the counter's play in blue.</div>` },

{ id: 'systems', t: 'Other counting systems', s: 'Hi-Lo, KO, Zen, Omega II…', b: `
<table class="t"><tr><th>System</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>A</th></tr>
<tr><td>Hi-Lo</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>−1</td><td>−1</td></tr>
<tr><td>KO</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>0</td><td>0</td><td>−1</td><td>−1</td></tr>
<tr><td>Hi-Opt II</td><td>+1</td><td>+1</td><td>+2</td><td>+2</td><td>+1</td><td>+1</td><td>0</td><td>0</td><td>−2</td><td>0</td></tr>
<tr><td>Omega II</td><td>+1</td><td>+1</td><td>+2</td><td>+2</td><td>+2</td><td>+1</td><td>0</td><td>−1</td><td>−2</td><td>0</td></tr>
<tr><td>Zen</td><td>+1</td><td>+1</td><td>+2</td><td>+2</td><td>+2</td><td>+1</td><td>0</td><td>0</td><td>−2</td><td>−1</td></tr>
<tr><td>Halves</td><td>+½</td><td>+1</td><td>+1</td><td>+1½</td><td>+1</td><td>+½</td><td>0</td><td>−½</td><td>−1</td><td>−1</td></tr></table>
<ul><li><b>Balanced</b> counts (Hi-Lo, Zen, Omega II, Halves) end at 0 and need a true count conversion.</li>
<li><b>Unbalanced</b> counts like <b>KO</b> (the 7 counts +1, so a deck ends at +4) skip the division — easier, slightly less precise.</li>
<li><b>Level 2 and 3</b> counts (+2, ±½ values) are more accurate but slower and more error-prone.</li></ul>
<div class="tip"><b>Our advice.</b> Speed and accuracy matter more than sophistication. Most players earn more with a fast, error-free Hi-Lo than with a complex count played slowly.</div>` },

{ id: 'beyond', t: 'Beyond counting', s: 'Advanced advantage play', b: `
<p class="lead">Counting is the best-known form of “advantage play”: legal methods that use information available at the table.</p>
<ul><li><b>Team play:</b> spotters count small-stake tables and call in a big player when the count is high, so no one shows a suspicious bet spread.</li>
<li><b>Shuffle tracking:</b> following clumps of high cards through a weak hand shuffle and cutting them into play. Modern multi-pass shuffles have largely ended it.</li>
<li><b>Ace sequencing:</b> memorising the cards next to an Ace to predict when it comes out again. Knowing your first card will be an Ace is worth an edge of about 50%.</li>
<li><b>Hole carding:</b> seeing a dealer's hole card when it is exposed by accident. Legal only without touching, devices or collusion.</li>
<li><b>Edge sorting:</b> exploiting tiny asymmetries in card backs. Courts have treated it as cheating — stay away.</li></ul>
<h3>How casinos fight back</h3>
<ul><li><b>Continuous shuffling machines</b> put cards back after every hand: counting becomes useless.</li><li>Shallow penetration, no mid-shoe entry, limits on bet spreads.</li><li>Backing off or barring winning players.</li></ul>
<div class="tip warn"><b>Never cheat.</b> Marking cards, devices, collusion with a dealer or past-posting are crimes. Advantage play stops where information is stolen or the game is changed.</div>` },

{ id: 'mind', t: 'Money, myths and mindset', s: 'What really changes your results', b: `
<h3>Myths</h3>
<ul><li><b>Betting systems</b> (Martingale, doubling after losses, Paroli…) don't change the edge. They only change how you lose: often small wins, sometimes one huge loss at the table limit.</li>
<li><b>“The dealer is due to bust.”</b> Past hands don't matter in a shuffled shoe — only the cards that remain (that's counting).</li>
<li><b>“Bad players at the table cost me.”</b> Their plays are random for you: on average they help you as often as they hurt you.</li>
<li><b>“Third base must protect the table.”</b> Same answer: play your own hand by the chart.</li></ul>
<h3>Healthy habits</h3>
<ul><li>Decide your session budget before you sit down, and leave when it's gone. Never chase losses.</li><li>Without a proven edge, blackjack is entertainment with a price — a small one if you play basic strategy.</li><li>Take breaks; tired players make mistakes.</li></ul>
<div class="tip warn"><b>If it stops being fun,</b> talk to someone. National helplines exist — for example Joueurs Info Service in France, GamCare/BeGambleAware in the UK or 1-800-GAMBLER in the US.</div>` },

{ id: 'etiquette', t: 'Table etiquette', s: 'Look like a regular', b: `
<ul><li><b>Hand signals</b> are required in real casinos (cameras record them). Shoe game, cards face up: tap or scratch the felt to hit, wave a flat hand to stand.</li>
<li><b>Double or split:</b> place the extra chips next to your bet, never on top. For a double, point one finger; for a split, make a V.</li>
<li><b>Don't touch</b> your cards in a shoe game, or your bet once the cards are out.</li>
<li><b>Buying in:</b> place cash on the felt between hands; the dealer cannot take it from your hand.</li>
<li><b>Tipping:</b> the usual way is a small bet for the dealer placed in front of yours.</li></ul>
<div class="tip"><b>This game's gestures</b> follow the same logic: tap = hit, swipe sideways = stand, swipe up = double, swipe down = split.</div>` },

{ id: 'books', t: 'Further reading', s: 'The classics', b: `
<ul><li><b>Edward O. Thorp — Beat the Dealer</b> (1962). The book that proved blackjack can be beaten.</li>
<li><b>Stanford Wong — Professional Blackjack.</b> The classic Hi-Lo reference; origin of “wonging”.</li>
<li><b>Don Schlesinger — Blackjack Attack.</b> Home of the Illustrious 18 and the deep maths of betting and risk.</li>
<li><b>Arnold Snyder — Blackbelt in Blackjack.</b> Practical counting, team play and shuffle tracking.</li>
<li><b>Peter Griffin — The Theory of Blackjack.</b> The mathematics behind it all.</li></ul>
<p>Next step: the drills, then Coach mode at the table.</p>` }
];

/* ---------------- charts ---------------- */
const UPS = [2,3,4,5,6,7,8,9,10,11];
function cell(t, soft, pv, up, E) {
  const o = { double: E ? (!soft && !pv && t >= 9 && t <= 11) || (pv === 5) : true, split: !!pv, surr: !E };
  const m = BJ.bsMove(t, soft, pv, up, o, E);
  if (m === 'split') return 'P';
  if (m === 'surr') return 'R';
  if (m === 'double') return BJ.bsMove(t, soft, pv, up, { double: false, split: false, surr: false }, E) === 'stand' ? 'Ds' : 'D';
  return m === 'stand' ? 'S' : 'H';
}
function chartTable(title, rows) {
  let h = `<div class="sec">${title}</div><table class="chart"><tr><th class="rh"></th>${UPS.map(u => `<th>${upLabel(u)}</th>`).join('')}</tr>`;
  for (const [lab, f] of rows) h += `<tr><th class="rh">${lab}</th>${UPS.map(u => { const c = f(u); return `<td class="c-${c}">${c}</td>`; }).join('')}</tr>`;
  return h + '</table>';
}
function chartsHTML(E) {
  const hard = [['5–8', u => cell(8, false, 0, u, E)], ...[9,10,11,12,13,14,15,16].map(t => [String(t), u => cell(t, false, 0, u, E)]), ['17+', u => cell(17, false, 0, u, E)]];
  const soft = [2,3,4,5,6,7,8,9].map(k => ['A,' + k, u => cell(11 + k, true, 0, u, E)]);
  const pairs = [2,3,4,5,6,7,8,9,10,11].map(k => [k === 11 ? 'A,A' : k === 10 ? '10,10' : k + ',' + k, u => cell(k === 11 ? 12 : k * 2, k === 11, k, u, E)]);
  return chartTable('Hard totals', hard) + chartTable('Soft totals', soft) + chartTable('Pairs', pairs) +
    `<div class="legend"><span><i class="c-H"></i>H Hit</span><span><i class="c-S"></i>S Stand</span><span><i class="c-D"></i>D Double, else hit</span><span><i class="c-Ds"></i>Ds Double, else stand</span><span><i class="c-P"></i>P Split</span>${E ? '' : '<span><i class="c-R"></i>R Surrender, else hit</span>'}</div>
    <p style="font-size:13px;color:rgba(241,234,214,.75)">6 decks, dealer stands on all 17s, ${E ? 'no hole card, double on 9–11 only, no surrender' : 'dealer peeks for blackjack, double on any two cards and after splits, late surrender'}. Dealer columns: his upcard.</p>`;
}

/* ---------------- card drawing ---------------- */
function card(key, w = 64) {
  const src = BJ.img(key), c = document.createElement('canvas'), d = Math.min(3, devicePixelRatio || 1), h = Math.round(w * src.height / src.width);
  c.width = w * d; c.height = h * d; c.style.width = w + 'px'; c.style.height = h + 'px';
  c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c;
}

/* ---------------- shell ---------------- */
let root, body, title, back, stack = [];
function build() {
  const st = el('style'); st.textContent = css; document.head.appendChild(st);
  root = el('div', 'acx'); root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Blackjack Academy');
  root.innerHTML = `<div class="acx-h"><button class="acx-ib" id="acxBack" aria-label="Back" hidden>‹</button><h1 id="acxT">Blackjack Academy</h1><button class="acx-ib" id="acxX" aria-label="Close">✕</button></div><div class="acx-b"><div class="acx-w" id="acxB"></div></div>`;
  document.body.appendChild(root);
  body = $('#acxB', root); title = $('#acxT', root); back = $('#acxBack', root);
  back.onclick = () => { stack.pop(); const f = stack.pop(); (f || home)(); };
  $('#acxX', root).onclick = close;
  addEventListener('keydown', e => { if (root.style.display !== 'none' && e.key === 'Escape') close(); });
}
function view(t, fn, html) {
  stack.push(fn); title.textContent = t; back.hidden = stack.length < 2; body.innerHTML = html || ''; $('.acx-b', root).scrollTop = 0;
}
function open() { if (!root) build(); root.style.display = 'flex'; stack = []; home(); }
function close() { if (root) root.style.display = 'none'; stopFlash(); }

/* ---------------- home ---------------- */
function home() {
  const read = store.get('bj-acad', []), n = read.length;
  view('Blackjack Academy', home, `
  <div class="hero"><h2 style="margin:0">Become a sharp player</h2><p>The complete blackjack course: from the rules to card counting and index plays. Learn, drill, then play with the coach at your side.</p>
  <div class="prog"><i style="width:${Math.round(n / CH.length * 100)}%"></i></div><div style="font-size:12.5px;color:rgba(241,234,214,.75);margin:-6px 0 12px">${n} of ${CH.length} lessons read</div>
  <div class="bar" style="margin-top:0"><button class="btn" id="go1">${n ? 'Continue the course' : 'Start the course'}</button></div></div>
  <div class="sec">Practice</div>
  <div class="grid">
   <button class="tile" data-k="strat"><span class="k">Strategy drill</span><span class="d">Real hands, instant feedback and the reason behind every play.</span></button>
   <button class="tile" data-k="charts"><span class="k">Strategy charts</span><span class="d">The full basic strategy for this table, American and European.</span></button>
   <button class="tile" data-k="count"><span class="k">Count drill</span><span class="d">Keep the Hi-Lo running count as cards flash by.</span></button>
   <button class="tile" data-k="tc"><span class="k">True count drill</span><span class="d">Convert running counts into true counts, fast.</span></button>
   <button class="tile" data-k="idx"><span class="k">Index flashcards</span><span class="d">Illustrious 18 and Fab 4: what changes, and when.</span></button>
   <button class="tile" data-k="coach"><span class="k">Play with the coach</span><span class="d">Go to the table: the coach explains each decision and flags mistakes.</span></button>
  </div>
  <div class="sec">The Blackjack Bible</div><div class="lst" id="lst"></div>`);
  const lst = $('#lst', body);
  CH.forEach((c, i) => { const b = el('button', 'row' + (read.includes(c.id) ? ' done' : ''), `<span class="no">${read.includes(c.id) ? '✓' : i + 1}</span><span class="tt"><b>${c.t}</b><small>${c.s}</small></span><span style="color:#e3c27a">›</span>`); b.onclick = () => lesson(i); lst.appendChild(b); });
  $('#go1', body).onclick = () => { const i = CH.findIndex(c => !read.includes(c.id)); lesson(i < 0 ? 0 : i); };
  body.querySelectorAll('.tile').forEach(t => t.onclick = () => ({ strat: stratDrill, charts, count: countDrill, tc: tcDrill, idx: idxDrill, coach: coachStart })[t.dataset.k]());
}

/* ---------------- lessons ---------------- */
const LINKS = { hard: ['Open the charts', charts], soft: ['Open the charts', charts], pairs: ['Try the strategy drill', () => stratDrill()], double: ['Try the strategy drill', () => stratDrill()], count: ['Try the count drill', () => countDrill()], tc: ['Try the true count drill', () => tcDrill()], index: ['Index flashcards', () => idxDrill()], books: ['Play with the coach', () => coachStart()] };
function lesson(i) {
  const c = CH[i], read = store.get('bj-acad', []);
  if (!read.includes(c.id)) { read.push(c.id); store.set('bj-acad', read); }
  const lk = LINKS[c.id];
  view(`Lesson ${i + 1} of ${CH.length}`, () => lesson(i), `<h2>${c.t}</h2>${c.b}${lk ? `<div class="bar"><button class="btn ghost" id="lk">${lk[0]}</button></div>` : ''}
   <div class="bar"><button class="btn ghost" id="pv" ${i ? '' : 'disabled'}>‹ Previous</button><button class="btn" id="nx">${i < CH.length - 1 ? 'Next ›' : 'Back to the Academy'}</button></div>`);
  if (lk) $('#lk', body).onclick = lk[1];
  $('#pv', body).onclick = () => { stack.pop(); lesson(i - 1); };
  $('#nx', body).onclick = () => { stack.pop(); i < CH.length - 1 ? lesson(i + 1) : (stack = [], home()); };
}

/* ---------------- charts ---------------- */
function charts(E = BJ.eu) {
  view('Strategy charts', () => charts(E), `<div class="seg2"><button data-e="0" class="${E ? '' : 'on'}">American</button><button data-e="1" class="${E ? 'on' : ''}">European</button></div>${chartsHTML(E)}`);
  body.querySelectorAll('.seg2 button').forEach(b => b.onclick = () => { stack.pop(); charts(b.dataset.e === '1'); });
}

/* ---------------- strategy drill ---------------- */
const sd = { n: 0, ok: 0, streak: 0, best: store.get('bj-sd-best', 0), E: null, miss: [] };
function genHand(E) {
  const r = Math.random(), up = pick(UPS);
  if (r < .3) { const pv = pick([2,3,4,5,6,7,8,9,10,11,11,8,9]); return { cards: [rankOf(pv), rankOf(pv)], up, pv, soft: pv === 11, t: pv === 11 ? 12 : pv * 2 }; }
  if (r < .58) { const k = pick([2,3,4,5,6,7,7,7,8]); return { cards: ['A', rankOf(k)].sort(() => Math.random() - .5), up, pv: 0, soft: true, t: 11 + k }; }
  let t = pick([8,9,9,10,10,11,11,12,12,12,13,13,14,14,15,15,15,16,16,16,17]), a, b;
  do { a = 2 + rnd(9); b = t - a; } while (b < 2 || b > 10 || a === b);
  return { cards: [rankOf(a), rankOf(b)], up, pv: 0, soft: false, t };
}
function stratDrill() {
  if (sd.E === null) sd.E = BJ.eu;
  const E = sd.E, h = genHand(E), o = { double: E ? (!h.soft && h.t >= 9 && h.t <= 11 && !(h.pv && h.pv !== 5)) || h.pv === 5 : true, split: !!h.pv, surr: !E };
  const best = BJ.bsMove(h.t, h.soft, h.pv, h.up, o, E), why = BJ.whyMove(best, h.t, h.soft, h.pv, h.up, E, o);
  const lab = h.pv ? `Pair of ${h.pv === 11 ? 'Aces' : h.pv === 10 ? 'tens' : h.pv + 's'}` : (h.soft ? 'Soft ' : 'Hard ') + h.t;
  view('Strategy drill', stratDrill, `<div class="seg2"><button data-e="0" class="${E ? '' : 'on'}">American</button><button data-e="1" class="${E ? 'on' : ''}">European</button></div>
   <div class="stats"><span>Streak ${sd.streak}</span><span>Best ${sd.best}</span><span>${sd.n ? Math.round(sd.ok / sd.n * 100) : 0}% of ${sd.n}</span></div>
   <div class="felt"><div class="lb">Dealer shows</div><div class="tbl" id="dl"></div><div class="lb" style="margin-top:8px">Your hand</div><div class="tbl" id="pl"></div><span class="tot">${lab}</span></div>
   <div class="acts">${Object.keys(ACT).map(a => `<button data-a="${a}" ${o[a] === false || (a === 'surr' && !o.surr) ? 'disabled' : ''}>${ACT[a]}</button>`).join('')}</div><div id="fb"></div>`);
  $('#dl', body).append(card(rankOf(h.up) + pick(SUITS), 60), card('back', 60));
  h.cards.forEach(r => $('#pl', body).append(card(r + pick(SUITS), 64)));
  body.querySelectorAll('.seg2 button').forEach(b => b.onclick = () => { sd.E = b.dataset.e === '1'; stack.pop(); stratDrill(); });
  body.querySelectorAll('.acts button').forEach(b => b.onclick = () => {
    const a = b.dataset.a, good = a === best; sd.n++; if (good) { sd.ok++; sd.streak++; if (sd.streak > sd.best) { sd.best = sd.streak; store.set('bj-sd-best', sd.best); } BJ.sound.clack(); } else { sd.streak = 0; BJ.sound.lose(); }
    body.querySelectorAll('.acts button').forEach(x => { x.disabled = true; if (x.dataset.a === best) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
    $('#fb', body).innerHTML = `<div class="fb"><div class="v" style="color:${good ? '#7fe0a0' : '#ffb4a8'}">${good ? 'Correct — ' + ACT[best] : 'The play is ' + ACT[best]}</div>${why}</div><div class="bar"><button class="btn" id="nx">Next hand</button></div>`;
    $('#nx', body).onclick = () => { stack.pop(); stratDrill(); };
  });
}

/* ---------------- count drill ---------------- */
let flashT = null; const stopFlash = () => { clearTimeout(flashT); flashT = null; };
const cd = { n: 20, sp: 1.0 };
function countDrill() {
  stopFlash();
  view('Count drill', countDrill, `<p class="lead">Cards appear one by one. Keep the Hi-Lo running count, then enter it.</p>
   <div class="tags" style="margin-bottom:14px"><span class="p">2–6 +1</span><span>7–9 0</span><span class="m">10–A −1</span></div>
   <div class="sec">Number of cards</div><div class="seg2" id="cn">${[10, 20, 30, 52].map(n => `<button data-n="${n}" class="${cd.n === n ? 'on' : ''}">${n === 52 ? 'Full deck' : n}</button>`).join('')}</div>
   <div class="sec">Speed</div><div class="seg2" id="cs">${[[1.4, 'Slow'], [1.0, 'Normal'], [.6, 'Fast'], [.35, 'Pro']].map(([s, l]) => `<button data-s="${s}" class="${cd.sp === s ? 'on' : ''}">${l}</button>`).join('')}</div>
   <div class="bar"><button class="btn" id="go">Start</button></div>`);
  $('#cn', body).onclick = e => { const b = e.target.closest('button'); if (b) { cd.n = +b.dataset.n; stack.pop(); countDrill(); } };
  $('#cs', body).onclick = e => { const b = e.target.closest('button'); if (b) { cd.sp = +b.dataset.s; stack.pop(); countDrill(); } };
  $('#go', body).onclick = runCount;
}
function runCount() {
  const deck = []; for (const r of ['2','3','4','5','6','7','8','9','10','J','Q','K','A']) for (const s of SUITS) deck.push(r + s);
  deck.sort(() => Math.random() - .5); const seq = deck.slice(0, cd.n); let i = 0;
  view('Count drill', runCount, `<div class="stats"><span id="ci">0 / ${seq.length}</span></div><div class="felt" style="min-height:230px;display:grid;place-items:center"><div id="cc"></div></div>`);
  const step = () => { if (!$('#cc', body)) return; if (i >= seq.length) return askCount(seq); const c = $('#cc', body); c.innerHTML = ''; c.append(card(seq[i], 120)); $('#ci', body).textContent = `${i + 1} / ${seq.length}`; BJ.sound.flick(); i++; flashT = setTimeout(step, cd.sp * 1000); };
  flashT = setTimeout(step, 500);
}
function askCount(seq) {
  const rc = seq.reduce((s, k) => s + BJ.hilo(k.slice(0, -1)), 0); let g = 0;
  view('Count drill', () => askCount(seq), `<p class="lead" style="text-align:center">What is the running count?</p><div class="step"><button id="m">−</button><div class="big" id="g">0</div><button id="p">+</button></div><div class="bar"><button class="btn" id="ok">Check</button></div><div id="fb"></div>`);
  const upd = () => $('#g', body).textContent = (g > 0 ? '+' : '') + g;
  $('#m', body).onclick = () => { g--; upd(); }; $('#p', body).onclick = () => { g++; upd(); };
  $('#ok', body).onclick = () => {
    const good = g === rc; good ? BJ.sound.win() : BJ.sound.lose();
    const lows = seq.filter(k => BJ.hilo(k.slice(0, -1)) > 0).length, highs = seq.filter(k => BJ.hilo(k.slice(0, -1)) < 0).length;
    $('#fb', body).innerHTML = `<div class="fb"><div class="v" style="color:${good ? '#7fe0a0' : '#ffb4a8'}">${good ? 'Perfect count!' : 'The count was ' + (rc > 0 ? '+' : '') + rc}</div>${lows} low cards (+1) and ${highs} high cards (−1)${good ? '' : ' — slow down a notch and try cancelling pairs.'}</div><div class="bar"><button class="btn ghost" id="st">Settings</button><button class="btn" id="ag">Again</button></div>`;
    $('#ok', body).disabled = true; $('#ag', body).onclick = () => { stack.pop(); runCount(); }; $('#st', body).onclick = () => { stack = []; home(); countDrill(); };
  };
}

/* ---------------- true count drill ---------------- */
const td = { n: 0, ok: 0 };
function tcDrill() {
  const dk = pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]), tc = pick([-3, -2, -1, 0, 1, 1, 2, 2, 3, 3, 4, 5, 6]), rc = Math.round(tc * dk + (Math.random() - .5) * dk * .6);
  const ans = Math.round(rc / dk), opts = [...new Set([ans, ans + 1, ans - 1, ans + 2, ans - 2])].slice(0, 4).sort(() => Math.random() - .5);
  view('True count drill', tcDrill, `<div class="stats"><span>${td.n ? Math.round(td.ok / td.n * 100) : 0}% of ${td.n}</span></div>
   <div class="felt"><div class="lb">Running count</div><div class="big">${rc > 0 ? '+' : ''}${rc}</div><div class="lb">Decks left in the shoe</div><div class="big" style="font-size:34px">${dk}</div></div>
   <p style="text-align:center;margin-top:12px">True count (rounded)?</p><div class="opts4">${opts.map(v => `<button data-v="${v}">${v > 0 ? '+' : ''}${v}</button>`).join('')}</div><div id="fb"></div>`);
  body.querySelectorAll('.opts4 button').forEach(b => b.onclick = () => {
    const v = +b.dataset.v, good = v === ans; td.n++; if (good) { td.ok++; BJ.sound.clack(); } else BJ.sound.lose();
    body.querySelectorAll('.opts4 button').forEach(x => { x.disabled = true; if (+x.dataset.v === ans) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
    $('#fb', body).innerHTML = `<div class="fb"><div class="v" style="color:${good ? '#7fe0a0' : '#ffb4a8'}">${good ? 'Right' : 'True count ' + (ans > 0 ? '+' : '') + ans}</div>${rc} ÷ ${dk} = ${(rc / dk).toFixed(2)}. ${ans >= 3 ? 'Big bet — and take insurance.' : ans >= 2 ? 'Raise your bet.' : ans <= 0 ? 'Minimum bet (or leave the table).' : 'Still about break-even: small bet.'}</div><div class="bar"><button class="btn" id="nx">Next</button></div>`;
    $('#nx', body).onclick = () => { stack.pop(); tcDrill(); };
  });
}

/* ---------------- index flashcards ---------------- */
const id = { n: 0, ok: 0 };
function idxDrill() {
  const all = [['INS', 11, 3, 'insurance'], ...BJ.I18, ...BJ.FAB4.map(([a, u, i]) => [a, u, i, 'surr'])], q = pick(all);
  const [a, u, i, m] = q, hit = m === 'hit', tc = hit ? i - 1 - rnd(2) : i + rnd(3), fire = Math.random() < .7, shown = fire ? tc : (hit ? i + 1 + rnd(2) : i - 1 - rnd(2));
  const hand = a === 'INS' ? 'Insurance offered (dealer shows an Ace)' : a === 'P10' ? `Pair of 10s vs ${u}` : `Hard ${a} vs ${u === 11 ? 'Ace' : u}`;
  let base;
  if (a === 'INS') base = 'decline';
  else { const pv = a === 'P10' ? 10 : 0, t = a === 'P10' ? 20 : a; base = BJ.bsMove(t, false, pv, u, { double: true, split: !!pv, surr: true }, false); if (m !== 'surr' && base === 'surr') base = 'hit'; if (m === 'surr' && base === 'surr') base = 'hit'; }
  const right = fire ? (a === 'INS' ? 'insurance' : m) : base;
  const choices = a === 'INS' ? ['insurance', 'decline'] : [...new Set([m, base, 'hit', 'stand'])].slice(0, 4);
  const NM = { ...ACT, insurance: 'Take insurance', decline: 'Decline' };
  view('Index flashcards', idxDrill, `<div class="stats"><span>${id.n ? Math.round(id.ok / id.n * 100) : 0}% of ${id.n}</span></div>
   <div class="felt"><div class="lb">${hand}</div><div class="big" style="font-size:30px;margin-top:10px">True count ${shown > 0 ? '+' : ''}${shown}</div><div class="lb" style="text-transform:none;letter-spacing:0">Basic strategy: ${NM[base] || ACT[base]}</div></div>
   <div class="opts4">${choices.map(c => `<button data-c="${c}">${NM[c]}</button>`).join('')}</div><div id="fb"></div>`);
  body.querySelectorAll('.opts4 button').forEach(b => b.onclick = () => {
    const good = b.dataset.c === right; id.n++; if (good) { id.ok++; BJ.sound.clack(); } else BJ.sound.lose();
    body.querySelectorAll('.opts4 button').forEach(x => { x.disabled = true; if (x.dataset.c === right) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
    const rule = a === 'INS' ? 'Take insurance at +3 or more.' : `${hand}: ${NM[m]} ${hit ? 'below' : 'at'} ${i > 0 ? '+' + i : i}${hit ? '' : ' or more'}.`;
    $('#fb', body).innerHTML = `<div class="fb"><div class="v" style="color:${good ? '#7fe0a0' : '#ffb4a8'}">${good ? 'Correct' : NM[right]}</div>${rule}</div><div class="bar"><button class="btn" id="nx">Next</button></div>`;
    $('#nx', body).onclick = () => { stack.pop(); idxDrill(); };
  });
}

/* ---------------- coach at the table ---------------- */
function coachStart() {
  view('Play with the coach', coachStart, `<p class="lead">The coach sits next to you at the table.</p>
   <ul><li>Before each decision it shows the best play and explains why.</li><li>The recommended gesture is highlighted.</li><li>If you choose differently, it tells you what the right play was. Your score is kept in Options.</li></ul>
   <div class="tip cnt"><b>Counting practice.</b> Turn on the Hi-Lo display to see the running count, the true count and the decks left. The coach then also shows Illustrious 18 and Fab 4 plays (American rules) in blue.</div>
   <div class="bar"><button class="btn ghost" id="c1">Coach only</button><button class="btn" id="c2">Coach + count</button></div>
   <p style="font-size:13px;color:rgba(241,234,214,.7)">You can switch both off anytime in Options (menu button at the top left).</p>`);
  $('#c1', body).onclick = () => { close(); BJ.playCoach(false); };
  $('#c2', body).onclick = () => { close(); BJ.playCoach(true); };
}

window.Academy = { open, close, chapters: CH };
})();
