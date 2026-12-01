/* Blackjack Academy — the Blackjack Bible, English edition. H gives the tables generated from the game engine. */
(window.ACAD_LESSONS = window.ACAD_LESSONS || {}).en = H => [
{ id: 'basics', t: 'The game in one minute', s: 'Goal, card values, hard and soft hands', b: `
<p class="lead">Blackjack is a duel between you and the dealer. The other players at the table don't matter: each one plays their own duel.</p>
<h3>The goal, in plain words</h3>
<p>You want a hand that is <b>closer to 21 than the dealer's</b> — without going over. Going over 21 is called <b>busting</b>, and a bust loses straight away.</p>
<p>There are three ways to win a hand: you have a higher total than the dealer, the dealer busts while you are still in, or you have a blackjack and he doesn't. If you and the dealer end on the same total, it is a <b>push</b>: you get your bet back.</p>
<h3>What each card is worth</h3>
<ul><li><b>2 to 10</b> are worth their number.</li>
<li><b>Jack, Queen and King</b> are worth 10. Together with the 10s they are called <b>ten-value cards</b>. There are 16 of them in each 52-card deck — almost one card in three. Keep that in mind: it explains half of all strategy.</li>
<li><b>The Ace</b> is worth 1 or 11 — whichever is better for you. You never have to choose: the total always uses the best value.</li></ul>
<div class="tip ex"><b>Examples.</b> King + 7 = 17. 5 + 4 + 9 = 18. Ace + 6 = 7 or 17, so we say “17”. Ace + 6 + 9: 11+6+9 would be 26, so the Ace counts 1 and the hand is 16.</div>
<h3>Hard and soft hands</h3>
<p>This is the most important word of the course. A hand is <b>soft</b> when it contains an Ace counted as 11. Ace + 6 is “soft 17”. A soft hand <b>cannot bust with one more card</b>: if the card is big, the Ace simply drops back to 1.</p>
<p>Every other hand is <b>hard</b>: 10 + 7 is “hard 17”. A hard 17 busts with any card from 5 up. Same total, completely different hand — which is why the strategy treats them differently.</p>
<h3>Blackjack</h3>
<p>An Ace with a ten-value card <b>as your first two cards</b> is a blackjack, also called a natural. It beats every other hand, including a 21 made with three or more cards, and it pays <b>3 to 2</b>: bet €10, win €15. You get one roughly once every 21 hands.</p>
<h3>How a round goes</h3>
<ol><li>You place your bet.</li><li>Everyone gets two cards face up. The dealer shows one card, his <b>upcard</b>; with American rules his second card stays face down (the <b>hole card</b>).</li>
<li>You play your hand with the options below.</li><li>The dealer then plays his hand by fixed rules: he must draw until he has 17 or more.</li><li>Bets are paid.</li></ol>
<h3>Your options</h3>
<ul><li><b>Hit</b> — take another card. You can hit as many times as you want.</li>
<li><b>Stand</b> — keep your total and end your turn.</li>
<li><b>Double down</b> — double your bet and receive <b>exactly one</b> more card. Only on your first two cards.</li>
<li><b>Split</b> — with a pair, separate the two cards into two hands, each with its own bet.</li>
<li><b>Surrender</b> — give up the hand and get half your bet back (American rules, first two cards only).</li>
<li><b>Insurance</b> — a side bet offered when the dealer shows an Ace (lesson 9 explains why to refuse it).</li></ul>
<h3>Where the casino's advantage comes from</h3>
<p>The dealer has no choices at all — and yet he wins slightly more often. Why? Because <b>you play first</b>. If you bust, you lose immediately, even if the dealer busts a moment later. That “double bust” goes to the house every time. You get back part of it with the 3-to-2 payout and with options the dealer doesn't have (doubling, splitting). Good strategy is exactly the art of using those options well.</p>
<div class="tip rec"><b>Remember</b><ul><li>Beat the dealer's total without passing 21.</li><li>Ten-value cards are almost one card in three.</li><li>Soft = an Ace counted as 11 = can't bust with one card.</li><li>You act first: that is the house edge.</li></ul></div>` },

{ id: 'table', t: 'Reading this table', s: 'The rules of the game you play here', b: `
<p class="lead">The rules printed on the felt change the right strategy and how much the casino earns. Reading them takes ten seconds — always do it.</p>
<h3>The rules at this table</h3>
<table class="t"><tr><th>Rule</th><th>This table</th><th>Good for you?</th></tr>
<tr><td>Number of decks</td><td>6, mixed together in a box called the <b>shoe</b></td><td>Neutral</td></tr>
<tr><td>Shuffle</td><td>When the yellow <b>cut card</b> comes out, about 75% through the shoe</td><td>Matters for counting</td></tr>
<tr><td>Dealer's soft 17</td><td>The dealer <b>stands on all 17s</b>, soft ones too (“S17”)</td><td>Yes</td></tr>
<tr><td>Blackjack pays</td><td>3 to 2</td><td>Yes — the normal, good payout</td></tr>
<tr><td>Insurance pays</td><td>2 to 1</td><td>Neutral (rarely worth taking)</td></tr>
<tr><td>Double down</td><td>On any first two cards, and after a split (“DAS”)</td><td>Yes</td></tr>
<tr><td>Splits</td><td>Up to 4 hands; split Aces get one card each</td><td>Standard</td></tr>
<tr><td>Surrender</td><td>Late surrender (after the dealer checks for blackjack)</td><td>Yes</td></tr></table>
<h3>Why “dealer stands on soft 17” matters</h3>
<p>With Ace + 6 the dealer has 17. If the rule says he stands, he stops at 17 — a weak final total. If it says he hits, he gets a chance to improve to 18–21. The “hit soft 17” version costs you about 0.2% more. Always prefer tables where the dealer stands.</p>
<h3>American rules: the dealer peeks</h3>
<p>The dealer takes a face-down second card. When his upcard is an Ace or a ten-value card, he secretly checks whether he has blackjack. If he does, the round ends at once and you only lose your original bet — you never had the chance to double or split. If he doesn't, you play knowing he has no blackjack.</p>
<h3>European rules: no hole card</h3>
<p>The dealer takes <b>only one card</b> at first and draws his second card after all players have finished. If he then makes blackjack, he wins <b>everything you have bet</b>, including the extra money from doubles and splits. To limit that, European tables usually allow doubling only on 9, 10 or 11, and offer no surrender. Lesson 10 explains how to adapt your play.</p>
<div class="tip ex"><b>Switch rules</b> with the American / European buttons on the title screen. The coach and the strategy charts follow automatically.</div>
<h3>Hand signals</h3>
<p>Real casinos require gestures, because cameras record them. This game uses the same idea: <b>tap</b> = hit (like tapping the felt), <b>swipe sideways</b> = stand (the flat-hand wave), <b>swipe up</b> = double, <b>swipe down</b> = split, <b>long press</b> = surrender.</p>
<div class="tip rec"><b>Remember</b><ul><li>Look for: 3 to 2, dealer stands on soft 17, double after split, surrender.</li><li>American: the dealer peeks, you never lose extra money to a blackjack.</li><li>European: his blackjack takes all your bets — be careful against a 10 or an Ace.</li></ul></div>` },

{ id: 'edge', t: 'The house edge', s: 'What it is and which rules move it', b: `
<p class="lead">The house edge is the share of each bet that the casino keeps on average. It is small in blackjack — if you play well.</p>
<h3>What it means</h3>
<p>An edge of 0.5% means that, over a very large number of hands, you lose on average 50 cents for every €100 bet. It says nothing about one evening: in a single session you can win or lose a lot. It is the average around which your results settle with time.</p>
<div class="tip ex"><b>Example.</b> You play 100 hands at €10. You have bet €1,000 in total. With a 0.5% edge, your expected loss is €5 — the price of a coffee for an hour of play. Play by feel and the same hour costs you €20 to €40.</div>
<h3>This table</h3>
<p>With perfect basic strategy, a 6-deck game where the dealer stands on soft 17, doubling after split is allowed, blackjack pays 3 to 2 and late surrender is offered has an edge of roughly <b>0.4%</b>. That is one of the best deals in a casino. Roulette, for comparison, takes 2.7% on a European wheel.</p>
<h3>How each rule changes the edge</h3>
<table class="t"><tr><th>Rule change</th><th class="n">Edge</th></tr>
<tr><td>Blackjack pays 6 to 5 instead of 3 to 2</td><td class="n">+1.39%</td></tr>
<tr><td>Dealer hits soft 17</td><td class="n">+0.22%</td></tr>
<tr><td>No doubling after a split</td><td class="n">+0.14%</td></tr>
<tr><td>Doubling only on 9, 10 or 11</td><td class="n">+0.09%</td></tr>
<tr><td>No late surrender</td><td class="n">+0.08%</td></tr>
<tr><td>Re-splitting Aces allowed</td><td class="n">−0.08%</td></tr>
<tr><td>No hole card (European)</td><td class="n">+0.1 to 0.3%</td></tr>
<tr><td>8 decks instead of a single deck</td><td class="n">about +0.6%</td></tr></table>
<p>The effects add up roughly: start from the base game and add or subtract.</p>
<h3>The 6-to-5 trap</h3>
<p>At a 6-to-5 table a €10 blackjack pays €12 instead of €15. It looks like a detail; it is not. That one change costs more than all the other bad rules together and multiplies the house edge by about four. These tables often advertise “single deck” to look attractive — the single deck does not make up for it.</p>
<div class="tip warn"><b>Common mistake.</b> Thinking that fewer decks is always better. Fewer decks help a little; the payout and the dealer's soft-17 rule matter far more.</div>
<div class="tip rec"><b>Remember</b><ul><li>The edge is an average over many hands, not a prediction for tonight.</li><li>Good rules + basic strategy ≈ 0.4–0.5%.</li><li>Walk away from 6 to 5.</li></ul></div>` },

{ id: 'dealer', t: "The dealer's weak spot", s: 'Bust chances by upcard', b: `
<p class="lead">The dealer has no choices: he must hit until 17. So his upcard tells you a lot about how his hand will end.</p>
<h3>How often the dealer busts</h3>
<table class="t"><tr><th>Dealer shows</th><th class="n">He busts</th><th>Reading</th></tr>${H.bust}</table>
<p>Figures for 6 decks with the dealer standing on soft 17. For a 10 or an Ace they assume he does not have blackjack.</p>
<h3>Why a 5 or 6 is so weak</h3>
<p>With a 5 or a 6 showing, the most likely hole card is a ten-value card (one card in three). That gives him 15 or 16 — the worst possible totals — and he <b>must</b> hit them. One more ten-value card and he busts. That is why the dealer busts more than 4 times in 10 with a 5 or 6.</p>
<h3>Why a 7 to Ace is strong</h3>
<p>With a 7, a likely hole card of ten gives him 17: he stops, already made. With a 10, a ten underneath gives 20. With an Ace, he can't bust with the second card and often ends on 18 to 21.</p>
<h3>Stiff hands</h3>
<p>Hard 12 to 16 are called <b>stiffs</b>. They are bad because one ten-value card busts them. Look at your chances of busting if you hit:</p>
<table class="t"><tr><th>Your hard total</th><th class="n">Bust if you hit</th></tr><tr><td>12</td><td class="n">31%</td></tr><tr><td>13</td><td class="n">38%</td></tr><tr><td>14</td><td class="n">46%</td></tr><tr><td>15</td><td class="n">54%</td></tr><tr><td>16</td><td class="n">62%</td></tr></table>
<p>So the whole question with a stiff is: <b>who should take the risk?</b> Against a weak card (2 to 6), let the dealer take it: stand, and hope he busts. Against a strong card (7 to Ace), the dealer will usually make 17 or more; if you stand on 15 you will lose most of the time, so you must try to improve, even if you bust sometimes.</p>
<div class="tip ex"><b>History.</b> In 1962, in <i>Beat the Dealer</i>, mathematician Edward Thorp gave a simple version: if the dealer shows 2 to 6, never risk busting; if he shows 7 to Ace, play like the dealer. Today's basic strategy is the refined, computer-proven version of that idea.</div>
<div class="tip rec"><b>Remember</b><ul><li>2 to 6 are the dealer's “bust cards”; 5 and 6 are the worst for him.</li><li>7 to Ace are strong: he usually makes his hand.</li><li>With a stiff, decide who takes the risk.</li></ul></div>` },

{ id: 'hard', t: 'Basic strategy: hard hands', s: 'The core rules, and why', b: `
<p class="lead">Basic strategy is the best decision for every hand, calculated by computers over billions of deals. It only uses two things: your cards and the dealer's upcard.</p>
<h3>The rules for hard hands</h3>
<table class="t"><tr><th>Your hand</th><th>What to do</th></tr>
<tr><td>8 or less</td><td>Always hit — you cannot bust</td></tr>
<tr><td>9</td><td>Double against 3, 4, 5, 6 — otherwise hit</td></tr>
<tr><td>10</td><td>Double against 2 to 9 — hit against 10 and Ace</td></tr>
<tr><td>11</td><td>Double against 2 to 10 — hit against an Ace</td></tr>
<tr><td>12</td><td>Stand against 4, 5, 6 — otherwise hit</td></tr>
<tr><td>13 to 16</td><td>Stand against 2 to 6 — hit against 7 to Ace</td></tr>
<tr><td>17 or more</td><td>Always stand</td></tr></table>
<p>With surrender available: surrender 16 against 9, 10 or Ace, and 15 against a 10 (see lesson 9). If you can't double (after a hit, for example), simply hit.</p>
<h3>Learn it in three blocks</h3>
<ol><li><b>Small hands (8 or less):</b> always hit. Nothing to think about.</li>
<li><b>Doubling hands (9, 10, 11):</b> the stronger your start, the more dealer cards you double against: 9 → 3 to 6, 10 → 2 to 9, 11 → 2 to 10.</li>
<li><b>Stiffs (12 to 16):</b> stand against bust cards, hit against strong cards. Only one exception: 12 hits against 2 and 3.</li></ol>
<h3>Why does 12 hit against a 2 or a 3?</h3>
<p>Two reasons. First, 12 is the stiff that busts the least: only ten-value cards (31%) bust it. Second, a 2 or a 3 is the weakest of the “bust cards” — the dealer busts 35–37% of the time, not 40–42% like with 4 to 6. The small chance of improving is worth the risk here.</p>
<h3>Why hit 16 against a 10 when you'll probably bust?</h3>
<p>Because standing is even worse. Against a 10 the dealer usually makes 17 or more, and then your 16 loses. Both options lose often, but hitting loses a little less. Even better: surrender it when you can.</p>
<div class="tip ex"><b>Worked example.</b> You have 10 + 3 = 13 and the dealer shows a 6. Rule: 13 against 2 to 6 → stand. In plain words: the dealer will probably need to draw to a stiff himself, and he busts 42% of the time. Don't risk your hand — let him take the risk.</div>
<div class="tip warn"><b>Common mistakes.</b> Standing on 12 against a 2 or 3 “because it's a weak card”. Not doubling 11 against a 10 “because the dealer has a strong card”. Hitting 13 against a 6 “because 13 is low”. The chart has already weighed all of that.</div>
<div class="tip rec"><b>Remember</b><ul><li>8 or less: hit. 17 or more: stand.</li><li>9, 10, 11: double against weak cards (more of them as your hand improves).</li><li>Stiffs stand against 2–6, except 12 against 2 and 3.</li></ul></div>` },

{ id: 'soft', t: 'Soft hands', s: 'Use the flexible Ace', b: `
<p class="lead">A soft hand is a hand with an Ace counted as 11. It is a gift: you can take a card without any risk of busting.</p>
<h3>The rules for soft hands</h3>
<table class="t"><tr><th>Your hand</th><th>What to do</th></tr>
<tr><td>A-2, A-3 (soft 13, 14)</td><td>Double against 5, 6 — otherwise hit</td></tr>
<tr><td>A-4, A-5 (soft 15, 16)</td><td>Double against 4, 5, 6 — otherwise hit</td></tr>
<tr><td>A-6 (soft 17)</td><td>Double against 3 to 6 — otherwise hit</td></tr>
<tr><td>A-7 (soft 18)</td><td>Double against 3 to 6 — stand against 2, 7, 8 — hit against 9, 10, Ace</td></tr>
<tr><td>A-8, A-9 (soft 19, 20)</td><td>Always stand</td></tr></table>
<p>If doubling is not allowed (after a hit, or at a European table), hit instead — except soft 18, which then stands.</p>
<h3>Why double a soft hand?</h3>
<p>Against a 4, 5 or 6 the dealer busts more than 4 times in 10. A soft hand can't bust with one card, so doubling simply puts more money on the table at the moment the dealer is weakest. Even if your card is small, you still have a decent chance that the dealer busts.</p>
<h3>Never stand on soft 17</h3>
<p>Soft 17 looks like 17, but 17 is a poor total: the dealer must reach at least 17, so the best you can hope for is a tie. And taking a card costs you nothing — you can't bust. Hit (or double against 3 to 6).</p>
<h3>Soft 18: the trickiest hand</h3>
<p>18 is a winning hand against a weak dealer card — so you double to win more. Against 7 or 8, 18 is ahead of the dealer's most likely result (17 or 18), so you stand. Against 9, 10 or Ace, 18 is behind: the dealer often ends on 19 or 20. Since one card cannot bust you, you hit to try to improve.</p>
<div class="tip ex"><b>Worked example.</b> Ace + 7 against a 9. Many players stand: “18 is good!”. But against a 9, the dealer will often reach 19. Hitting gives you a free chance to get 19, 20 or 21 — and if you draw a big card, the Ace becomes 1 and you play on.</div>
<h3>Soft hands after taking cards</h3>
<p>A hand can be soft with three or more cards: Ace + 2 + 4 is soft 17. Play it with the same rules (but you can no longer double). It stops being soft when the Ace has to count 1: Ace + 6 + 9 is a hard 16.</p>
<div class="tip rec"><b>Remember</b><ul><li>A soft hand can't bust with one card.</li><li>Double soft hands against weak dealer cards.</li><li>Never stand on soft 17. Soft 18: double / stand / hit depending on the dealer.</li></ul></div>` },

{ id: 'pairs', t: 'Splitting pairs', s: 'Always, never and sometimes', b: `
<p class="lead">With two cards of the same value you can split them into two hands. Each hand gets a new card and its own bet, equal to the first.</p>
<h3>The rules</h3>
<table class="t"><tr><th>Pair</th><th>What to do</th></tr>
<tr><td><b>A-A</b></td><td>Always split</td></tr><tr><td><b>8-8</b></td><td>Always split</td></tr>
<tr><td>10-10</td><td>Never split — stand on 20</td></tr><tr><td>5-5</td><td>Never split — play it as a 10 (double against 2 to 9)</td></tr>
<tr><td>9-9</td><td>Split against 2–6, 8, 9 — stand against 7, 10, Ace</td></tr>
<tr><td>7-7</td><td>Split against 2–7 — otherwise hit</td></tr><tr><td>6-6</td><td>Split against 2–6 — otherwise hit</td></tr>
<tr><td>4-4</td><td>Split against 5, 6 (if you may double after splitting) — otherwise hit</td></tr>
<tr><td>2-2, 3-3</td><td>Split against 2–7 — otherwise hit</td></tr></table>
<h3>The two “always”</h3>
<p><b>Aces:</b> together they make a soft 12, a poor hand. Split, each Ace starts a new hand from 11 — and a ten-value card on either gives 21. You receive only one card on each split Ace, and a 21 made that way pays 1 to 1, not as a blackjack. It is still the best split in the game.</p>
<p><b>Eights:</b> together they make 16, the worst total in blackjack. Split, each hand starts from 8 — not great, but much better than 16. Against a 10 or an Ace, splitting 8s still loses money on average… but it loses <b>less</b> than playing 16. Choosing the smaller loss is part of good strategy.</p>
<h3>The two “never”</h3>
<p><b>Tens:</b> 20 wins most of the time. Breaking it into two hands starting from 10 throws away a near-certain win. <b>Fives:</b> together they make 10, an excellent hand to double. Each 5 alone would be a poor start.</p>
<h3>The “sometimes”: the dealer decides</h3>
<p>Small pairs (2s, 3s, 6s, 7s) are split against weak dealer cards: you put more money out while the dealer is likely to bust, and each hand starts better than the pair did. Against strong cards you would just be putting more money on two weak hands.</p>
<p><b>9s</b> are the interesting case. Against a 7 you stand: the dealer most often ends on 17, and your 18 already beats it. Against a 10 or an Ace your 18 is behind, but two hands starting from 9 would be worse still — so you keep your 18.</p>
<div class="tip ex"><b>Worked example.</b> 6-6 against a 5. As a hand, 12 against 5 → stand. Split, you get two hands starting from 6 against a dealer who busts 42% of the time, and you may double either one if you catch a 4 or a 5. Twice the money in the best possible situation.</div>
<div class="tip warn"><b>Common mistakes.</b> Splitting 10s “to win twice”. Not splitting 8s against a 10 “because I'll lose twice”. Splitting 5s.</div>
<div class="tip rec"><b>Remember</b><ul><li>Always Aces and 8s. Never 10s and 5s.</li><li>Small pairs: split against weak dealer cards.</li><li>9s: split except against 7, 10 and Ace.</li></ul></div>` },

{ id: 'double', t: 'Doubling down', s: 'Put more money out at the right time', b: `
<p class="lead">Doubling down is how good players win their money back. You double your bet when you have the advantage, and accept one single card in exchange.</p>
<h3>The idea</h3>
<p>You should double when two things are true: <b>one card will very often give you a strong hand</b>, and <b>the dealer is likely to end weak or bust</b>. In those moments you are the favourite — so you want more money on the table.</p>
<h3>The doubling hands</h3>
<ul><li><b>11</b> — the best double of all. Any ten-value card (almost one in three) gives you 21; a 7, 8 or 9 still gives 18 to 20. Double against everything except an Ace.</li>
<li><b>10</b> — almost as good: a ten-value card gives 20. Double against 2 to 9. Not against 10 or Ace, which start as strong as you.</li>
<li><b>9</b> — only against the weakest cards, 3 to 6. With a 2 the dealer is a little too strong.</li>
<li><b>Soft 13 to 18</b> — against weak cards (see lesson 6). You can't bust with your card, and the dealer busts often.</li></ul>
<h3>Why only one card?</h3>
<p>That is the price of doubling. With 11 or 10 it is no problem: you would usually stop after one card anyway. That is also why you never double 12 or more: one card would too often bust you or leave you stuck on a low total.</p>
<div class="tip ex"><b>Worked example.</b> You bet €10 and get 6 + 5 = 11 against a dealer 6. You double: your bet becomes €20. Even if your card is small, the dealer busts 42% of the time. Over many hands this double earns far more than just hitting.</div>
<h3>Doubling after a split</h3>
<p>At this table you may double on a hand created by a split. Example: you split 8s, and receive a 3 on the first 8 — you have 11. Double it like any other 11. This rule is what makes splitting small pairs profitable.</p>
<div class="tip warn"><b>Common mistake: being shy.</b> Many players skip doubles because they are afraid of losing twice. But each correct double is a bet where you have the edge. Skipping them is one of the most expensive habits in blackjack.</div>
<div class="tip rec"><b>Remember</b><ul><li>11: double except against an Ace. 10: against 2–9. 9: against 3–6.</li><li>Soft hands double against weak cards.</li><li>A correct double is your best bet of the night: make it.</li></ul></div>` },

{ id: 'surr', t: 'Surrender and insurance', s: 'The two most misunderstood options', b: `
<h3>Surrender: losing less on purpose</h3>
<p class="lead">Surrender means giving up your hand and getting half your bet back. It sounds like cowardice; used correctly, it is pure maths.</p>
<p>At this table it is <b>late surrender</b>: the dealer first checks for blackjack, then you may surrender your first two cards. Use it only for these hands:</p>
<ul><li>Hard <b>16</b> against 9, 10 or Ace (but always split 8-8).</li><li>Hard <b>15</b> against a 10.</li></ul>
<p>Why? Those hands win so rarely that, on average, they lose more than half of the bet if you play them. Surrender loses exactly half — so it is the cheapest option.</p>
<div class="tip ex"><b>Example.</b> You bet €20 with 10 + 6 against a dealer 10. Playing it out, you lose on average a bit more than €10. Surrendering costs exactly €10. Over hundreds of hands, the difference adds up.</div>
<div class="tip warn"><b>Don't overdo it.</b> Surrendering 12, 13 or 14 is a mistake: those hands lose, but less than half the time on average.</div>
<h3>Insurance: a bet you should refuse</h3>
<p>When the dealer shows an Ace, you may bet up to half your stake that he has blackjack. If he does, insurance pays 2 to 1; if not, you lose it.</p>
<p>To break even on a bet paid 2 to 1, you need to win more than one time in three. So the real question is: <b>is the hole card a ten more than one time in three?</b></p>
<p>In a fresh 6-deck shoe there are 96 ten-value cards. With the Ace showing, 311 cards are unseen, so the chance of a ten is 96 ÷ 311 = <b>30.9%</b> — less than one in three. On average, insurance loses about <b>7.4%</b> of what you put on it.</p>
<h3>“Even money”</h3>
<p>If you have a blackjack and the dealer shows an Ace, he will offer you “even money”: a sure 1-to-1 win now. It is exactly the same bet as insurance, just presented nicely. Refuse it too: over time you earn more by taking your 3-to-2 chance.</p>
<div class="tip cnt"><b>The counter's exception.</b> When many small cards have already been played, the share of tens grows. At a <b>true count of +3 or more</b> (lesson 12), more than a third of the remaining cards are tens — insurance becomes a good bet. It is the most valuable count play of all.</div>
<div class="tip rec"><b>Remember</b><ul><li>Surrender: 16 against 9, 10, A and 15 against 10. Nothing else.</li><li>Insurance and even money: no, unless you count and the true count is +3 or more.</li></ul></div>` },

{ id: 'euro', t: 'European rules (no hole card)', s: 'Adjust against a 10 or an Ace', b: `
<p class="lead">In European blackjack the dealer draws his second card only after you have played. If he then makes blackjack, he wins everything — including your doubles and splits.</p>
<h3>What changes for you</h3>
<p>With American rules, if the dealer has blackjack you find out immediately and only lose your first bet. With European rules you may have doubled or split first — and lose all of it. This risk only exists when the dealer shows <b>a 10 or an Ace</b>, the cards that can make blackjack. Against 2 to 9 nothing changes.</p>
<h3>The adjustments</h3>
<p>Against a <b>10 or an Ace</b>, avoid putting extra money out:</p>
<ul><li><b>Don't double 10 or 11</b> — just hit.</li>
<li><b>Don't split 8-8</b> — play it as a hard 16 and hit (there is no surrender).</li>
<li><b>Split Aces against a 10</b>, but not against an Ace.</li>
<li>Other pairs: no splitting against 10 or Ace (that was already the case).</li></ul>
<p>Against 2 to 9, play normal basic strategy, with the European restriction that you may only double on hard 9, 10 or 11 (no soft doubles).</p>
<div class="tip ex"><b>Example.</b> 6 + 5 = 11 against a dealer 10. American table: double (he has already checked he has no blackjack). European table: just hit — about one time in thirteen he will turn a blackjack, and he would take both bets.</div>
<h3>What it costs</h3>
<p>No-hole-card rules cost the player about 0.1 to 0.3% compared with American rules. Add the restriction on doubling and the absence of surrender, and the European game is a little more expensive — but still a good game if you play the adjustments.</p>
<div class="tip rec"><b>Remember</b><ul><li>Only against 10 or Ace: don't double, don't split (except Aces against a 10).</li><li>Against 2 to 9: normal strategy, doubling only on 9–11.</li></ul></div>` },

{ id: 'count', t: 'Card counting: why it works', s: 'The Hi-Lo count', b: `
<p class="lead">Unlike roulette, blackjack has a memory: a card that has been played will not come back before the shuffle. Counting is simply keeping track of what is left.</p>
<h3>Which cards help you?</h3>
<p><b>Tens and Aces help the player:</b></p>
<ul><li>More blackjacks. Yours are paid 3 to 2, the dealer's only take your bet.</li>
<li>The dealer busts more: he must hit his 12–16, and a rich shoe busts him.</li>
<li>Your doubles on 10 and 11 succeed more often.</li>
<li>Insurance becomes profitable.</li></ul>
<p><b>Small cards (2 to 6) help the dealer:</b> they turn his stiff hands into 17–21. So when many small cards have been played, the remaining shoe is rich in tens and Aces — good for you.</p>
<h3>The Hi-Lo count</h3>
<p>You don't memorise every card. You give each card a simple value:</p>
<div class="tags"><span class="p">2 +1</span><span class="p">3 +1</span><span class="p">4 +1</span><span class="p">5 +1</span><span class="p">6 +1</span><span>7 0</span><span>8 0</span><span>9 0</span><span class="m">10 −1</span><span class="m">J Q K −1</span><span class="m">A −1</span></div>
<p style="margin-top:10px">Start at 0 after the shuffle. Each time a card appears, add its value. That total is the <b>running count</b>. The higher it is, the richer the shoe in big cards.</p>
<div class="tip ex"><b>Example.</b> First round: 5, King, 3, 8, Ace, 6, 2, 10. That is +1 −1 +1 0 −1 +1 +1 −1 = <b>+1</b>. Next round: 4, 6, 9, 3, 5 → +1 +1 0 +1 +1 = +4, so the running count is now <b>+5</b>.</div>
<p>The system is <b>balanced</b>: there are as many +1 cards (2 to 6, 20 per deck) as −1 cards (tens and Aces, 20 per deck). A full deck counts back to exactly 0 — a great way to check yourself.</p>
<h3>How to practise</h3>
<ol><li>Learn the values until you don't think about them.</li>
<li>Count down a deck of cards, one by one. You should end on 0.</li>
<li>Get faster: aim for under 25 seconds per deck without mistakes.</li>
<li>Learn to cancel pairs at a glance: a King and a 5 together count 0.</li>
<li>Then practise in noise and while talking: at a real table, the count must be invisible.</li></ol>
<p>Use the <b>Count drill</b> in the Academy, then turn on the Hi-Lo display at the table to check yourself hand after hand.</p>
<div class="tip warn"><b>Legal, but not welcome.</b> Counting in your head is legal. Using any device is illegal. Casinos may still refuse your bets or ask you to leave.</div>
<div class="tip rec"><b>Remember</b><ul><li>2–6: +1. 7–9: 0. 10–A: −1.</li><li>Positive count = shoe rich in big cards = good for you.</li><li>A full deck counts back to 0.</li></ul></div>` },

{ id: 'tc', t: 'True count and bet sizing', s: 'From count to money', b: `
<p class="lead">The running count tells you how many extra big cards are left. The true count tells you how concentrated they are — and that is what decides your bets.</p>
<h3>Why divide?</h3>
<p>A running count of +6 means 6 extra big cards. If only one deck is left, those 6 cards make a big difference. If five decks are left, they are diluted. So we divide by the number of decks still to be played:</p>
<p style="text-align:center"><b>True count = running count ÷ decks remaining</b></p>
<div class="tip ex"><b>Examples.</b> Running count +9, 3 decks left → true count +3. Running count +6, 4 decks left → +1.5. Running count −4, 2 decks left → −2.</div>
<h3>Estimating the decks left</h3>
<p>Look at the discard tray: if about 2 decks have been played from a 6-deck shoe, about 4 remain. Half-deck precision is enough. In this game, the Hi-Lo display shows the decks left so you can train your eye.</p>
<h3>What the true count is worth</h3>
<p>A common rule of thumb: each point of true count moves the edge by about <b>half a percent</b> in your favour. Starting from about −0.4% at the top of the shoe:</p>
<table class="t"><tr><th>True count</th><th class="n">Your approximate edge</th></tr><tr><td>0</td><td class="n">−0.4%</td></tr><tr><td>+1</td><td class="n">about break-even</td></tr><tr><td>+2</td><td class="n">+0.6%</td></tr><tr><td>+3</td><td class="n">+1.1%</td></tr><tr><td>+5</td><td class="n">+2.1%</td></tr></table>
<h3>Betting: the real source of profit</h3>
<p>Counting earns money because you <b>bet small when the shoe is bad and big when it is good</b>. A simple ramp for 6 decks:</p>
<table class="t"><tr><th>True count</th><th class="n">Bet</th></tr><tr><td>+1 or less</td><td class="n">1 unit</td></tr><tr><td>+2</td><td class="n">2 units</td></tr><tr><td>+3</td><td class="n">4 units</td></tr><tr><td>+4</td><td class="n">6 units</td></tr><tr><td>+5 and more</td><td class="n">8 units</td></tr></table>
<h3>Bankroll and risk</h3>
<p>Even with an edge, the swings are huge: you can lose for days. A common guideline is a bankroll of at least <b>300 to 500 times</b> your minimum bet — €3,000 to €5,000 for €10 units — and professionals use more.</p>
<p>The <b>Kelly criterion</b> says how much to bet: a fraction of your bankroll in proportion to your edge (for blackjack, roughly your edge divided by about 1.3). With a 1% edge and €10,000, that is about €75. Many professionals bet only half of that, to reduce the risk of losing everything (the <b>risk of ruin</b>).</p>
<div class="tip"><b>Penetration matters.</b> The deeper the cut card, the more often high counts appear. A shoe cut at 75% (like here) is playable; at 50% it is barely worth it.</div>
<div class="tip cnt"><b>Wonging.</b> Stanford Wong's idea: watch a table from behind, count, and sit down only when the count is good. You skip most bad hands. Many casinos forbid joining in the middle of a shoe for this reason.</div>
<div class="tip rec"><b>Remember</b><ul><li>True count = running count ÷ decks left.</li><li>About +0.5% per point; break-even around +1.</li><li>The profit comes from the bet spread — and it needs a solid bankroll.</li></ul></div>` },

{ id: 'index', t: 'Index plays: Illustrious 18 & Fab 4', s: 'When the count changes the play', b: `
<p class="lead">Basic strategy is perfect for an average shoe. When the shoe is unusually rich or poor in big cards, a few decisions change. The “index” is the true count at which you switch.</p>
<h3>How to read an index</h3>
<p>Example: <b>16 against 10, index 0</b>. Basic strategy says hit. But if the true count is 0 or more, the shoe has more tens than usual: hitting will bust you more often, and the dealer is more likely to bust too. So you <b>stand</b>. Below 0, you hit as usual.</p>
<p>For plays marked “below”, it works the other way: <b>13 against 2, index −1</b> means you normally stand, but hit when the true count is below −1 (the shoe is full of small cards, so hitting is safer).</p>
<h3>The Illustrious 18</h3>
<p>In 1986, Don Schlesinger ranked the index plays by how much they earn. The 18 best capture most of the possible gain. Insurance alone is worth more than a third of it, and the top three — insurance, 16 vs 10 and 15 vs 10 — nearly 60%.</p>
<table class="t"><tr><th>#</th><th>Hand</th><th>Play</th><th class="n">True count</th></tr><tr><td class="n">1</td><td>Insurance</td><td>Take it</td><td class="n">+3</td></tr>${H.i18}</table>
<p>Values for Hi-Lo, 6 decks, dealer standing on soft 17. The play applies when the true count is at least the index (or below it for the “Hit” lines).</p>
<h3>The Fab 4 (if surrender is offered)</h3>
<table class="t"><tr><th>Hand</th><th>Play</th><th class="n">True count</th></tr>${H.fab}</table>
<h3>How to learn them</h3>
<ol><li>Start with the top three: insurance at +3, 16 vs 10 at 0, 15 vs 10 at +4.</li><li>Add the 10-10 splits and 10 vs 10.</li><li>Then the rest, a few at a time, with the Index flashcards.</li></ol>
<div class="tip cnt"><b>Live practice.</b> Turn on Coach mode and the Hi-Lo count in the Options. When the true count reaches an index, the coach shows the counter's play in blue.</div>
<div class="tip rec"><b>Remember</b><ul><li>An index is the true count where the best play changes.</li><li>Learn the top 3 first: they are most of the value.</li></ul></div>` },

{ id: 'systems', t: 'Other counting systems', s: 'Hi-Lo, KO, Zen, Omega II…', b: `
<p class="lead">Hi-Lo is not the only count. Others give different values to the cards, to be a bit more precise — at the cost of being harder to use.</p>
<table class="t"><tr><th>System</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>A</th></tr>
<tr><td>Hi-Lo</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>−1</td><td>−1</td></tr>
<tr><td>KO</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>0</td><td>0</td><td>−1</td><td>−1</td></tr>
<tr><td>Hi-Opt II</td><td>+1</td><td>+1</td><td>+2</td><td>+2</td><td>+1</td><td>+1</td><td>0</td><td>0</td><td>−2</td><td>0</td></tr>
<tr><td>Omega II</td><td>+1</td><td>+1</td><td>+2</td><td>+2</td><td>+2</td><td>+1</td><td>0</td><td>−1</td><td>−2</td><td>0</td></tr>
<tr><td>Zen</td><td>+1</td><td>+1</td><td>+2</td><td>+2</td><td>+2</td><td>+1</td><td>0</td><td>0</td><td>−2</td><td>−1</td></tr>
<tr><td>Halves</td><td>+½</td><td>+1</td><td>+1</td><td>+1½</td><td>+1</td><td>+½</td><td>0</td><td>−½</td><td>−1</td><td>−1</td></tr></table>
<h3>Balanced or unbalanced?</h3>
<p><b>Balanced</b> counts (Hi-Lo, Zen, Omega II, Halves) return to 0 after a full deck. They need the true count division. <b>Unbalanced</b> counts like <b>KO</b> (“Knock-Out”) count the 7 as +1, so a deck ends at +4. The advantage: you can skip the division and bet directly from the running count, with a “key” value adapted to the number of decks. Easier, slightly less precise.</p>
<h3>Level 1, 2, 3</h3>
<p>The level is the largest value used. Hi-Lo and KO are level 1 (only +1 and −1). Zen and Omega II are level 2 (+2 and −2). Halves is level 3 (it uses halves). Higher levels follow the real effect of each card more closely, but they are slower, tire you faster and cause more mistakes.</p>
<h3>Ace in or out?</h3>
<p>Some counts give the Ace 0 (Hi-Opt II, Omega II) and keep a separate count of Aces. Counting the Ace helps you size your bets (Aces make blackjacks); ignoring it helps playing decisions. Side counts are for experts.</p>
<div class="tip"><b>Our advice.</b> Speed and accuracy matter more than sophistication. Most players earn more with a fast, error-free Hi-Lo than with a complex count played slowly. Master Hi-Lo first; change only if you play a lot and want the last few percent.</div>
<div class="tip rec"><b>Remember</b><ul><li>Hi-Lo: simple, balanced, the reference.</li><li>KO: no division, a good beginner choice.</li><li>Level 2–3: more precise, more demanding.</li></ul></div>` },

{ id: 'beyond', t: 'Beyond counting', s: 'Advanced advantage play', b: `
<p class="lead">“Advantage play” means legal ways to gain an edge by using information visible at the table. Counting is the best known; here are the others — and their limits.</p>
<h3>Team play</h3>
<p>Spotters sit at several tables, bet the minimum and count. When a shoe becomes very positive, they discreetly signal a “big player”, who comes in and bets big. Nobody shows a suspicious bet spread. This is how the famous university teams played in the 1980s and 1990s.</p>
<h3>Shuffle tracking</h3>
<p>Some hand shuffles do not mix cards well: a group of tens and Aces played together can stay grouped after the shuffle. A tracker follows that group and tries to cut it into play, or to bet big when it arrives. Modern multi-pass shuffles have largely made it obsolete.</p>
<h3>Ace sequencing</h3>
<p>The player memorises the cards placed just before an Ace in the discards. After a weak shuffle, when those “key cards” appear again, the Ace is probably next. Knowing your first card will be an Ace is worth an edge of about 50% on that hand.</p>
<h3>Hole carding</h3>
<p>Sometimes a careless dealer shows his hole card for a moment while checking it. Knowing that card changes the game completely. It is legal only if you don't touch anything, use no device and don't work with the dealer: you only use what he shows by accident.</p>
<h3>Edge sorting</h3>
<p>It means spotting tiny printing differences on the backs of cards. Courts have treated it as cheating in famous cases. Stay away.</p>
<h3>How casinos fight back</h3>
<ul><li><b>Continuous shuffling machines</b> put the cards back after every hand: counting becomes useless.</li>
<li><b>Shallow penetration</b>: shuffling after half the shoe.</li><li><b>No mid-shoe entry</b> to stop wonging.</li>
<li><b>Backing off</b> a player (“you may play, but not blackjack”) or barring him.</li></ul>
<div class="tip warn"><b>Never cheat.</b> Marking cards, devices, working with a dealer, changing a bet after seeing the cards: these are crimes. Advantage play stops where information is stolen or the game is changed.</div>
<div class="tip rec"><b>Remember</b><ul><li>Legal: using what everyone can see, with your own head.</li><li>Illegal: devices, collusion, touching the game.</li><li>Shuffling machines make counting useless — choose shoe games.</li></ul></div>` },

{ id: 'mind', t: 'Money, myths and mindset', s: 'What really changes your results', b: `
<p class="lead">At the table, your head matters as much as your strategy. Here are the most common myths, and the habits of good players.</p>
<h3>Betting systems don't work</h3>
<p>The Martingale (double your bet after each loss) promises a sure win. In reality, you win small amounts often… until a losing streak forces you to bet a fortune, or hits the table limit. Six losses in a row starting from €10 means a €640 bet to win back €10. No betting system changes the house edge: it only changes how you lose.</p>
<h3>“The dealer is due to bust”</h3>
<p>Past results mean nothing in themselves. Whether the dealer busted three times in a row says nothing about the next hand — only the cards still in the shoe matter, and that is exactly what counting measures.</p>
<h3>“Bad players at the table cost me”</h3>
<p>A player who hits when he shouldn't takes a card that would have gone to someone else. Sometimes it is a card that would have saved the dealer, sometimes one that would have helped you. On average it is neutral: his mistakes cost <b>him</b>, not you. The same goes for the player in the last seat (“third base”): he does not have to “protect” the table.</p>
<h3>“I'm on a streak”</h3>
<p>Streaks exist, but you can only see them afterwards. Raising your bets because you “feel hot” only increases your losses on average.</p>
<h3>Healthy habits</h3>
<ul><li><b>Decide your budget before you sit down</b>, and only bring that amount.</li>
<li><b>Never chase losses.</b> Doubling your stakes to win back quickly is the shortest path to disaster.</li>
<li><b>Set a time limit</b> and take breaks: tired players make mistakes.</li>
<li>Without counting, blackjack is <b>entertainment with a price</b>. With basic strategy, that price is small.</li></ul>
<div class="tip warn"><b>If it stops being fun,</b> talk to someone. Free and confidential helplines exist — for example Joueurs Info Service in France, GamCare / BeGambleAware in the UK, or 1-800-GAMBLER in the United States.</div>
<div class="tip rec"><b>Remember</b><ul><li>No betting system beats the house edge.</li><li>Other players' mistakes don't cost you on average.</li><li>A fixed budget, no chasing, regular breaks.</li></ul></div>` },

{ id: 'etiquette', t: 'Table etiquette', s: 'Look like a regular', b: `
<p class="lead">A few simple rules make you look like a regular and avoid misunderstandings with the dealer.</p>
<h3>Hand signals</h3>
<p>In a casino your words don't count: cameras record your gestures. In a shoe game, cards are dealt face up and you must not touch them:</p>
<ul><li><b>Hit:</b> tap the felt with your finger, or scratch it towards you.</li>
<li><b>Stand:</b> wave your hand flat above your cards.</li>
<li><b>Double:</b> place a second bet <b>next to</b> your first (never on top) and show one finger.</li>
<li><b>Split:</b> place a second bet next to the first and make a V with two fingers.</li>
<li><b>Surrender:</b> say “surrender” and draw a line with your finger behind your bet.</li></ul>
<h3>Chips and money</h3>
<ul><li>To buy chips, put your cash on the felt <b>between two rounds</b>. The dealer can't take it from your hand.</li>
<li>Never touch your bet once the cards are out.</li><li>Stack your chips with the highest value at the bottom.</li><li>Ask to “colour up” when you leave: the dealer changes your small chips for bigger ones.</li></ul>
<h3>Tipping the dealer</h3>
<p>The usual way is to place a small bet for the dealer, in front of your own. If you win, he wins too. It is not required, but it is appreciated.</p>
<h3>Table manners</h3>
<ul><li>Don't comment on other players' decisions.</li><li>Play at a steady pace: know your decision before your turn.</li><li>Don't use your phone at the table — in many casinos it is forbidden while playing.</li></ul>
<div class="tip"><b>In this game</b> the gestures follow the same logic: tap = hit, swipe sideways = stand, swipe up = double, swipe down = split, long press = surrender.</div>` },

{ id: 'books', t: 'Further reading', s: 'The classics', b: `
<p class="lead">To go further, these books are the references of the game.</p>
<ul><li><b>Edward O. Thorp — Beat the Dealer</b> (1962). The book that proved blackjack can be beaten and launched card counting.</li>
<li><b>Stanford Wong — Professional Blackjack.</b> The classic Hi-Lo reference, with complete index tables. The origin of “wonging”.</li>
<li><b>Don Schlesinger — Blackjack Attack.</b> Home of the Illustrious 18, and the deepest work on betting, bankroll and risk.</li>
<li><b>Arnold Snyder — Blackbelt in Blackjack.</b> Practical counting, team play and shuffle tracking, very readable.</li>
<li><b>Peter Griffin — The Theory of Blackjack.</b> The mathematics behind it all, for the curious.</li></ul>
<h3>Your path from here</h3>
<ol><li>Know the hard-hand rules by heart (strategy drill until 95% correct).</li><li>Add soft hands and pairs.</li><li>Play at the table with the coach on until mistakes become rare.</li><li>Learn Hi-Lo with the count drill, then the true count.</li><li>Add the top index plays.</li></ol>` }
];
