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

/* ---------------- language ---------------- */
const T = {
 en: { title: 'Blackjack Academy', heroT: 'Become a sharp player', heroP: 'The complete blackjack course, in plain words: from the rules to card counting and index plays. Learn, drill, then play with the coach at your side.',
  read: (n, m) => `${n} of ${m} lessons read`, start: 'Start the course', cont: 'Continue the course', practice: 'Practice', bible: 'The Blackjack Bible',
  tiles: { strat: ['Strategy drill', 'Real hands, instant feedback and the reason behind every play.'], charts: ['Strategy charts', 'The full basic strategy for this table, American and European.'], count: ['Count drill', 'Keep the Hi-Lo running count as cards flash by.'], tc: ['True count drill', 'Convert running counts into true counts, fast.'], idx: ['Index flashcards', 'Illustrious 18 and Fab 4: what changes, and when.'], coach: ['Play with the coach', 'Go to the table: the coach explains each decision and flags mistakes.'] },
  lesson: (i, n) => `Lesson ${i} of ${n}`, prev: '‹ Previous', next: 'Next ›', backAcad: 'Back to the Academy',
  links: { charts: 'Open the charts', strat: 'Try the strategy drill', count: 'Try the count drill', tc: 'Try the true count drill', idx: 'Index flashcards', coach: 'Play with the coach' },
  am: 'American', eu: 'European', hard: 'Hard totals', soft: 'Soft totals', pairs: 'Pairs',
  leg: { H: 'H Hit', S: 'S Stand', D: 'D Double, else hit', Ds: 'Ds Double, else stand', P: 'P Split', R: 'R Surrender, else hit' }, cellL: { H: 'H', S: 'S', D: 'D', Ds: 'Ds', P: 'P', R: 'R' },
  chartNote: E => `6 decks, dealer stands on all 17s, ${E ? 'no hole card, double on 9–11 only, no surrender' : 'dealer peeks for blackjack, double on any two cards and after splits, late surrender'}. Columns: the dealer's upcard.`,
  streak: 'Streak', best: 'Best', of: (p, n) => `${p}% of ${n}`, dShows: 'Dealer shows', yHand: 'Your hand',
  pair: v => `Pair of ${v === 11 ? 'Aces' : v === 10 ? 'tens' : v + 's'}`, softT: t => 'Soft ' + t, hardT: t => 'Hard ' + t,
  act: { hit: 'Hit', stand: 'Stand', double: 'Double', split: 'Split', surr: 'Surrender' }, correct: a => 'Correct — ' + a, theplay: a => 'The play is ' + a, nextHand: 'Next hand',
  cdLead: 'Cards appear one by one. Keep the Hi-Lo running count in your head, then enter it.', nCards: 'Number of cards', fullDeck: 'Full deck', speed: 'Speed', speeds: ['Slow', 'Normal', 'Fast', 'Pro'], go: 'Start',
  askRC: 'What is the running count?', check: 'Check', perfect: 'Perfect count!', was: c => 'The count was ' + c, breakdown: (l, h) => `${l} low cards (+1) and ${h} high cards (−1)`, slow: ' — slow down a notch and try cancelling pairs.', settings: 'Settings', again: 'Again',
  rcL: 'Running count', dkL: 'Decks left in the shoe', tcQ: 'True count (rounded)?', right: 'Right', tcIs: v => 'True count ' + v,
  tcAdv: a => a >= 3 ? 'Big bet — and take insurance.' : a >= 2 ? 'Raise your bet.' : a <= 0 ? 'Minimum bet (or leave the table).' : 'Still about break-even: small bet.', nextQ: 'Next',
  ins: 'Insurance offered (dealer shows an Ace)', pair10: u => `Pair of 10s vs ${u}`, hardVs: (a, u) => `Hard ${a} vs ${u === 11 ? 'Ace' : u}`, tcBig: v => 'True count ' + v, basic: 'Basic strategy: ',
  takeIns: 'Take insurance', decline: 'Decline', insRule: 'Take insurance at +3 or more.', rule: (hd, p, hit, i) => `${hd}: ${p} ${hit ? 'below' : 'at'} ${i}${hit ? '' : ' or more'}.`,
  coachT: 'Play with the coach', coachP: `<p class="lead">The coach sits next to you at the table.</p><ul><li>Before each decision it shows the best play and explains why, in plain words.</li><li>The recommended gesture is highlighted.</li><li>If you choose differently, it tells you what the right play was. Your score is kept in Options.</li></ul><div class="tip cnt"><b>Counting practice.</b> Turn on the Hi-Lo display to see the running count, the true count and the decks left. The coach then also shows Illustrious 18 and Fab 4 plays (American rules) in blue.</div>`,
  c1: 'Coach only', c2: 'Coach + count', cNote: 'You can switch both off anytime in Options (menu button, top left). The coach speaks the language chosen here.',
  bustR: u => u <= 6 ? 'Weak — a “bust card”' : u <= 9 ? 'Strong' : 'Very strong', ace: 'Ace', below: 'below ', play: { hit: 'Hit', stand: 'Stand', split: 'Split', double: 'Double', surr: 'Surrender' }, lang: 'Language',
  tabs: ['Course', 'Practice', 'At the table'], nextUp: 'Next lesson', allDone: 'Course completed — well done! Review any lesson below.', lessonsN: (r, n) => `${r}/${n} read`, practiseMod: 'Practise this part',
  mods: [['The fundamentals', 'Rules, the table, the house edge and the dealer.'], ['Basic strategy', 'The best play for every hand, and why.'], ['Card counting', 'Hi-Lo, true count, bets and index plays.'], ['Going further', 'Advantage play, mindset, etiquette and books.']],
  grp: [['Basic strategy', 'Learn the right play until it becomes automatic.'], ['Card counting', 'Train speed and accuracy, step by step.']],
  stat: { strat: (b, p) => `Best streak ${b}${p != null ? ' · ' + p + '% this session' : ''}`, none: 'Not started yet' },
  tableP: 'Put the course into practice at the real table. The coach explains each decision as you play.', score: (o, n) => n ? `Coach score: <b>${o}/${n}</b> correct decisions (${Math.round(o / n * 100)}%)` : 'No coached decisions yet.', reset: 'Reset score',
  state: (c, k) => `Coach is <b>${c ? 'on' : 'off'}</b> · Hi-Lo display is <b>${k ? 'on' : 'off'}</b>`, back2: 'Back to the table', off: 'Turn the coach off' },
 fr: { title: 'Académie du Blackjack', heroT: 'Devenez un joueur redoutable', heroP: 'Le cours complet de blackjack, en mots simples : des règles au comptage des cartes et aux index. Apprenez, entraînez-vous, puis jouez avec le coach à vos côtés.',
  read: (n, m) => `${n} leçon${n > 1 ? 's' : ''} lue${n > 1 ? 's' : ''} sur ${m}`, start: 'Commencer le cours', cont: 'Continuer le cours', practice: 'S\'entraîner', bible: 'La Bible du blackjack',
  tiles: { strat: ['Exercice de stratégie', 'De vraies mains, une correction immédiate et l\'explication de chaque coup.'], charts: ['Tableaux de stratégie', 'La stratégie de base complète de cette table, américaine et européenne.'], count: ['Exercice de comptage', 'Tenez le compte Hi-Lo pendant que les cartes défilent.'], tc: ['Exercice de true count', 'Convertissez vite le compte courant en true count.'], idx: ['Fiches d\'index', 'Illustrious 18 et Fab 4 : ce qui change, et quand.'], coach: ['Jouer avec le coach', 'À la table : le coach explique chaque décision et signale les erreurs.'] },
  lesson: (i, n) => `Leçon ${i} sur ${n}`, prev: '‹ Précédente', next: 'Suivante ›', backAcad: 'Retour à l\'Académie',
  links: { charts: 'Ouvrir les tableaux', strat: 'Essayer l\'exercice de stratégie', count: 'Essayer l\'exercice de comptage', tc: 'Essayer l\'exercice de true count', idx: 'Fiches d\'index', coach: 'Jouer avec le coach' },
  am: 'Américain', eu: 'Européen', hard: 'Mains dures', soft: 'Mains souples', pairs: 'Paires',
  leg: { H: 'T Tirer', S: 'R Rester', D: 'D Doubler, sinon tirer', Ds: 'Dr Doubler, sinon rester', P: 'S Séparer', R: 'A Abandonner, sinon tirer' }, cellL: { H: 'T', S: 'R', D: 'D', Ds: 'Dr', P: 'S', R: 'A' },
  chartNote: E => `6 jeux, le croupier reste sur tous les 17, ${E ? 'pas de carte cachée, double sur 9–11 seulement, pas d\'abandon' : 'le croupier vérifie le blackjack, double sur deux cartes quelconques et après séparation, abandon tardif'}. Colonnes : la carte visible du croupier.`,
  streak: 'Série', best: 'Record', of: (p, n) => `${p} % sur ${n}`, dShows: 'Le croupier montre', yHand: 'Votre main',
  pair: v => `Paire ${v === 11 ? 'd\'As' : v === 10 ? 'de 10' : 'de ' + v}`, softT: t => t + ' souple', hardT: t => t + ' dur',
  act: { hit: 'Tirer', stand: 'Rester', double: 'Doubler', split: 'Séparer', surr: 'Abandon' }, correct: a => 'Bravo — ' + a, theplay: a => 'Le bon coup : ' + a, nextHand: 'Main suivante',
  cdLead: 'Les cartes apparaissent une par une. Tenez le compte Hi-Lo de tête, puis entrez-le.', nCards: 'Nombre de cartes', fullDeck: 'Jeu complet', speed: 'Vitesse', speeds: ['Lent', 'Normal', 'Rapide', 'Pro'], go: 'Commencer',
  askRC: 'Quel est le compte courant ?', check: 'Vérifier', perfect: 'Compte parfait !', was: c => 'Le compte était ' + c, breakdown: (l, h) => `${l} petites cartes (+1) et ${h} grosses cartes (−1)`, slow: ' — ralentissez un peu et essayez d\'annuler les paires.', settings: 'Réglages', again: 'Recommencer',
  rcL: 'Compte courant', dkL: 'Jeux restants dans le sabot', tcQ: 'True count (arrondi) ?', right: 'Exact', tcIs: v => 'True count ' + v,
  tcAdv: a => a >= 3 ? 'Grosse mise — et prenez l\'assurance.' : a >= 2 ? 'Augmentez votre mise.' : a <= 0 ? 'Mise minimale (ou quittez la table).' : 'Encore à peu près l\'équilibre : petite mise.', nextQ: 'Suivant',
  ins: 'Assurance proposée (le croupier montre un As)', pair10: u => `Paire de 10 contre ${u}`, hardVs: (a, u) => `${a} dur contre ${u === 11 ? 'As' : u}`, tcBig: v => 'True count ' + v, basic: 'Stratégie de base : ',
  takeIns: 'Prendre l\'assurance', decline: 'Refuser', insRule: 'Prenez l\'assurance à +3 ou plus.', rule: (hd, p, hit, i) => `${hd} : ${p.toLowerCase()} ${hit ? 'sous' : 'à partir de'} ${i}.`,
  coachT: 'Jouer avec le coach', coachP: `<p class="lead">Le coach s'assoit à côté de vous à la table.</p><ul><li>Avant chaque décision, il affiche le meilleur coup et explique pourquoi, en mots simples.</li><li>Le geste recommandé s'allume.</li><li>Si vous jouez autrement, il vous dit quel était le bon coup. Votre score est gardé dans les Options.</li></ul><div class="tip cnt"><b>Entraînement au comptage.</b> Activez l'affichage Hi-Lo pour voir le compte courant, le true count et les jeux restants. Le coach montre alors aussi en bleu les coups des Illustrious 18 et Fab 4 (règles américaines).</div>`,
  c1: 'Coach seul', c2: 'Coach + comptage', cNote: 'Vous pouvez désactiver les deux à tout moment dans les Options (bouton menu en haut à gauche). Le coach parle la langue choisie ici.',
  bustR: u => u <= 6 ? 'Faible — une « carte faible »' : u <= 9 ? 'Forte' : 'Très forte', ace: 'As', below: 'sous ', play: { hit: 'Tirer', stand: 'Rester', split: 'Séparer', double: 'Doubler', surr: 'Abandonner' }, lang: 'Langue',
  tabs: ['Cours', 'Entraînement', 'À la table'], nextUp: 'Prochaine leçon', allDone: 'Cours terminé — bravo ! Revoyez n\'importe quelle leçon ci-dessous.', lessonsN: (r, n) => `${r}/${n} lues`, practiseMod: 'S\'entraîner sur cette partie',
  mods: [['Les fondamentaux', 'Les règles, la table, l\'avantage du casino et le croupier.'], ['La stratégie de base', 'Le meilleur coup pour chaque main, et pourquoi.'], ['Le comptage des cartes', 'Hi-Lo, true count, mises et index.'], ['Pour aller plus loin', 'Jeu à avantage, état d\'esprit, savoir-vivre et livres.']],
  grp: [['Stratégie de base', 'Apprenez le bon coup jusqu\'à ce qu\'il devienne automatique.'], ['Comptage des cartes', 'Travaillez la vitesse et la précision, pas à pas.']],
  stat: { strat: (b, p) => `Meilleure série ${b}${p != null ? ' · ' + p + ' % cette séance' : ''}`, none: 'Pas encore commencé' },
  tableP: 'Mettez le cours en pratique à la vraie table. Le coach explique chaque décision pendant que vous jouez.', score: (o, n) => n ? `Score du coach : <b>${o}/${n}</b> décisions correctes (${Math.round(o / n * 100)} %)` : 'Aucune décision coachée pour l\'instant.', reset: 'Remettre le score à zéro',
  state: (c, k) => `Coach <b>${c ? 'activé' : 'désactivé'}</b> · Affichage Hi-Lo <b>${k ? 'activé' : 'désactivé'}</b>`, back2: 'Retour à la table', off: 'Désactiver le coach' }
};
let L = BJ.lang === 'fr' ? 'fr' : 'en', S = T[L], CH = null;
const H = () => ({
  bust: [2,3,4,5,6,7,8,9,10,11].map(u => `<tr><td>${u === 11 ? S.ace : u}</td><td class="n">${BJ.BUST[u]}${L === 'fr' ? ' %' : '%'}</td><td>${S.bustR(u)}</td></tr>`).join(''),
  i18: BJ.I18.map(([a, u, i, m], k) => `<tr><td class="n">${k + 2}</td><td>${a === 'P10' ? '10,10' : a} ${L === 'fr' ? 'contre' : 'vs'} ${u === 11 ? (L === 'fr' ? 'As' : 'A') : u}</td><td>${S.play[m]}</td><td class="n">${m === 'hit' ? S.below : ''}${i > 0 ? '+' + i : i}</td></tr>`).join(''),
  fab: BJ.FAB4.map(([a, u, i]) => `<tr><td>${a} ${L === 'fr' ? 'contre' : 'vs'} ${u === 11 ? (L === 'fr' ? 'As' : 'A') : u}</td><td>${S.play.surr}</td><td class="n">${i > 0 ? '+' + i : i}</td></tr>`).join('')
});
function loadLessons(cb) {
  const ready = () => { CH = window.ACAD_LESSONS[L](H()); cb(); };
  if (window.ACAD_LESSONS && window.ACAD_LESSONS[L]) return ready();
  const s = document.createElement('script'); s.src = `lessons-${L}.js`; s.onload = ready; s.onerror = () => { body.innerHTML = '<p>Offline — lessons unavailable.</p>'; }; document.head.appendChild(s);
}
function setLang(l) { L = l; S = T[L]; BJ.setLang(L); CH = null; const f = stack[stack.length - 1]; stack.pop(); loadLessons(() => (f || home)()); updLang(); }
function updLang() { root.querySelectorAll('.lgb').forEach(b => b.classList.toggle('on', b.dataset.l === L)); }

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
  let h = `<div class="sec">${title}</div><table class="chart"><tr><th class="rh"></th>${UPS.map(u => `<th>${u === 11 ? (L === 'fr' ? 'As' : 'A') : u}</th>`).join('')}</tr>`;
  for (const [lab, f] of rows) h += `<tr><th class="rh">${lab}</th>${UPS.map(u => { const c = f(u); return `<td class="c-${c}">${S.cellL[c]}</td>`; }).join('')}</tr>`;
  return h + '</table>';
}
function chartsHTML(E) {
  const A = L === 'fr' ? 'As' : 'A';
  const hard = [['5–8', u => cell(8, false, 0, u, E)], ...[9,10,11,12,13,14,15,16].map(t => [String(t), u => cell(t, false, 0, u, E)]), ['17+', u => cell(17, false, 0, u, E)]];
  const soft = [2,3,4,5,6,7,8,9].map(k => [A + ',' + k, u => cell(11 + k, true, 0, u, E)]);
  const pairs = [2,3,4,5,6,7,8,9,10,11].map(k => [k === 11 ? A + ',' + A : k === 10 ? '10,10' : k + ',' + k, u => cell(k === 11 ? 12 : k * 2, k === 11, k, u, E)]);
  return chartTable(S.hard, hard) + chartTable(S.soft, soft) + chartTable(S.pairs, pairs) +
    `<div class="legend">${['H', 'S', 'D', 'Ds', 'P'].concat(E ? [] : ['R']).map(k => `<span><i class="c-${k}"></i>${S.leg[k]}</span>`).join('')}</div>
    <p style="font-size:13px;color:rgba(241,234,214,.75)">${S.chartNote(E)}</p>`;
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
  const st = el('style'); st.textContent = css + `.acx .ex{border-left-color:#e9dcc0;background:rgba(255,255,255,.06)}.acx .rec{border-left-color:#2fa860;background:rgba(47,168,96,.12)}.acx .rec ul{margin:6px 0 0}
.acx .lg{display:inline-grid;grid-auto-flow:column;gap:2px;padding:3px;border-radius:10px;background:rgba(0,0,0,.3);border:1px solid rgba(227,194,122,.35)}.acx .lg button{min-width:36px;height:32px;border:0;border-radius:8px;background:transparent;color:#e9dcc0;font:700 12px Inter,sans-serif;cursor:pointer}.acx .lg button.on{background:#e3c27a;color:#23160a}`;
  st.textContent += `.acx .tabs{display:grid;grid-template-columns:repeat(3,1fr);width:100%;margin-bottom:14px}.acx .tabs button{min-height:40px;font-size:13.5px}
.acx .nextup{background:linear-gradient(180deg,#f6dc95,#d6a849 55%,#b9862f);border:0;color:#2a1806}.acx .nextup .tt b{color:#2a1806}.acx .nextup .tt small{color:rgba(42,24,6,.75);font-weight:600}.acx .nextup .no{background:rgba(42,24,6,.15);color:#2a1806}
.acx .mod{border:1px solid rgba(227,194,122,.3);border-radius:16px;background:rgba(3,20,10,.35);margin:12px 0;overflow:hidden}
.acx .mh{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.acx .mh .mn{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:#e3c27a;color:#23160a;font:700 16px "Libre Baskerville",Georgia,serif;flex:none}
.acx .mh .tt{flex:1}.acx .mh .tt b{display:block;font:700 15.5px "Libre Baskerville",Georgia,serif;color:#f6dc95}.acx .mh .tt small{font-size:12.5px;color:rgba(241,234,214,.7)}
.acx .mh .mp{font:600 11.5px Inter,sans-serif;color:rgba(241,234,214,.75);text-align:right;white-space:nowrap}.acx .mh .mp i{display:block;margin-top:5px;height:4px;width:54px;border-radius:2px;background:linear-gradient(90deg,#2fa860 var(--p),rgba(255,255,255,.15) var(--p))}
.acx .mh .ch{color:#e3c27a;font-size:20px;transition:transform .2s}.acx .mod.open .mh .ch{transform:rotate(90deg)}
.acx .mb2{display:none;padding:0 12px 14px}.acx .mod.open .mb2{display:grid}
.acx .tile .sx{margin-top:auto;font:600 11.5px Inter,sans-serif;color:#7fe0a0}
.acx .crumb{font:700 11.5px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:rgba(227,194,122,.85);margin-bottom:4px}`;
  document.head.appendChild(st);
  root = el('div', 'acx'); root.setAttribute('role', 'dialog');
  root.innerHTML = `<div class="acx-h"><button class="acx-ib" id="acxBack" aria-label="Back" hidden>‹</button><h1 id="acxT"></h1><div class="lg" role="radiogroup" aria-label="Language"><button class="lgb" data-l="en">EN</button><button class="lgb" data-l="fr">FR</button></div><button class="acx-ib" id="acxX" aria-label="Close">✕</button></div><div class="acx-b"><div class="acx-w" id="acxB"></div></div>`;
  document.body.appendChild(root);
  body = $('#acxB', root); title = $('#acxT', root); back = $('#acxBack', root);
  back.onclick = () => { stack.pop(); const f = stack.pop(); (f || home)(); };
  $('#acxX', root).onclick = close;
  root.querySelectorAll('.lgb').forEach(b => b.onclick = () => { if (b.dataset.l !== L) setLang(b.dataset.l); });
  addEventListener('keydown', e => { if (root.style.display !== 'none' && e.key === 'Escape') close(); });
}
function view(t, fn, html) {
  stack.push(fn); title.textContent = t; back.hidden = stack.length < 2; body.innerHTML = html || ''; $('.acx-b', root).scrollTop = 0; root.setAttribute('aria-label', S.title);
}
function open() { if (!root) build(); L = BJ.lang === 'fr' ? 'fr' : 'en'; S = T[L]; updLang(); root.style.display = 'flex'; stack = []; loadLessons(home); }
function close() { if (root) root.style.display = 'none'; stopFlash(); }

/* ---------------- home : three tabs ---------------- */
const MODS = [['basics', 'table', 'edge', 'dealer'], ['hard', 'soft', 'pairs', 'double', 'surr', 'euro'], ['count', 'tc', 'index', 'systems'], ['beyond', 'mind', 'etiquette', 'books']];
const MODGO = ['charts', 'strat', 'count', 'coach'];
let tab = store.get('bj-acad-tab', 0);
function home() {
  const read = store.get('bj-acad', []).filter(x => CH.some(c => c.id === x)), n = read.length, nx = CH.findIndex(c => !read.includes(c.id));
  view(S.title, home, `<div class="seg2 tabs">${S.tabs.map((t, i) => `<button data-t="${i}" class="${tab === i ? 'on' : ''}">${t}</button>`).join('')}</div><div id="tb"></div>`);
  body.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { tab = +b.dataset.t; store.set('bj-acad-tab', tab); stack.pop(); home(); });
  const tb = $('#tb', body);
  if (tab === 0) {
    tb.innerHTML = `<div class="hero"><h2 style="margin:0">${S.heroT}</h2><p>${S.heroP}</p><div class="prog"><i style="width:${Math.round(n / CH.length * 100)}%"></i></div>
      <div style="font-size:12.5px;color:rgba(241,234,214,.75);margin:-6px 0 12px">${S.read(n, CH.length)}</div>
      ${nx < 0 ? `<p style="margin:0">${S.allDone}</p>` : `<button class="row nextup" id="go1"><span class="no">${nx + 1}</span><span class="tt"><small>${n ? S.nextUp : S.start}</small><b>${CH[nx].t}</b></span><span style="color:#2a1806;font-weight:700">›</span></button>`}</div>`;
    MODS.forEach((ids, m) => {
      const ls = ids.map(x => CH.findIndex(c => c.id === x)).filter(i => i >= 0), r = ls.filter(i => read.includes(CH[i].id)).length;
      const open = store.get('bj-acad-open', [0, 1, 2, 3].filter(k => k === Math.max(0, MODS.findIndex(a => a.includes(CH[nx < 0 ? 0 : nx].id)))));
      const sec = el('section', 'mod' + (open.includes(m) ? ' open' : ''));
      sec.innerHTML = `<button class="mh"><span class="mn">${m + 1}</span><span class="tt"><b>${S.mods[m][0]}</b><small>${S.mods[m][1]}</small></span><span class="mp">${S.lessonsN(r, ls.length)}<i style="--p:${Math.round(r / ls.length * 100)}%"></i></span><span class="ch">›</span></button><div class="mb2 lst"></div>`;
      const lst = $('.mb2', sec);
      ls.forEach(i => { const c = CH[i], d = read.includes(c.id), b = el('button', 'row' + (d ? ' done' : ''), `<span class="no">${d ? '✓' : i + 1}</span><span class="tt"><b>${c.t}</b><small>${c.s}</small></span><span style="color:#e3c27a">›</span>`); b.onclick = () => lesson(i); lst.appendChild(b); });
      const pr = el('button', 'btn ghost', S.practiseMod + ' — ' + (MODGO[m] === 'coach' ? S.tiles.coach[0] : S.tiles[MODGO[m]][0])); pr.style.marginTop = '4px'; pr.onclick = GO[MODGO[m]]; lst.appendChild(pr);
      $('.mh', sec).onclick = () => { sec.classList.toggle('open'); const o = [...body.querySelectorAll('.mod')].map((s2, k) => s2.classList.contains('open') ? k : -1).filter(k => k >= 0); store.set('bj-acad-open', o); };
      tb.appendChild(sec);
    });
    const g1 = $('#go1', tb); if (g1) g1.onclick = () => lesson(nx);
  } else if (tab === 1) {
    const st = { strat: S.stat.strat(sd.best, sd.n ? Math.round(sd.ok / sd.n * 100) : null), charts: '', count: '', tc: td.n ? S.of(Math.round(td.ok / td.n * 100), td.n) : '', idx: id.n ? S.of(Math.round(id.ok / id.n * 100), id.n) : '' };
    [['strat', 'charts'], ['count', 'tc', 'idx']].forEach((keys, g) => {
      tb.insertAdjacentHTML('beforeend', `<div class="sec">${S.grp[g][0]}</div><p style="margin:-4px 0 10px;font-size:13.5px;color:rgba(241,234,214,.75)">${S.grp[g][1]}</p><div class="grid">${keys.map(k => `<button class="tile" data-k="${k}"><span class="k">${S.tiles[k][0]}</span><span class="d">${S.tiles[k][1]}</span>${st[k] ? `<span class="sx">${st[k]}</span>` : ''}</button>`).join('')}</div>`);
    });
    tb.querySelectorAll('.tile').forEach(t => t.onclick = GO[t.dataset.k]);
  } else {
    const [o, mi] = BJ.coachScore();
    tb.innerHTML = `<div class="hero"><h2 style="margin:0">${S.coachT}</h2><p>${S.tableP}</p></div>${S.coachP}
      <p style="font-size:14px">${S.state(BJ.coachOn, BJ.countOn)}</p><p style="font-size:14px">${S.score(o, o + mi)}</p>
      <div class="bar"><button class="btn ghost" id="c1">${S.c1}</button><button class="btn" id="c2">${S.c2}</button></div>
      <div class="bar">${BJ.coachOn ? `<button class="btn ghost" id="c0">${S.off}</button>` : ''}${o + mi ? `<button class="btn ghost" id="cr">${S.reset}</button>` : ''}</div>
      <p style="font-size:13px;color:rgba(241,234,214,.7)">${S.cNote}</p>`;
    $('#c1', tb).onclick = () => { close(); BJ.playCoach(false); };
    $('#c2', tb).onclick = () => { close(); BJ.playCoach(true); };
    const c0 = $('#c0', tb); if (c0) c0.onclick = () => { BJ.coachOff(); stack.pop(); home(); };
    const cr = $('#cr', tb); if (cr) cr.onclick = () => { BJ.resetCoach(); stack.pop(); home(); };
  }
}
/* ---------------- lessons ---------------- */
const LINKS = { hard: 'charts', soft: 'charts', pairs: 'strat', double: 'strat', count: 'count', tc: 'tc', index: 'idx', books: 'coach' };
const GO = { charts: () => charts(), strat: () => stratDrill(), count: () => countDrill(), tc: () => tcDrill(), idx: () => idxDrill(), coach: () => coachStart() };
function lesson(i) {
  const c = CH[i], read = store.get('bj-acad', []);
  if (!read.includes(c.id)) { read.push(c.id); store.set('bj-acad', read); }
  const lk = LINKS[c.id];
  const mi = MODS.findIndex(a => a.includes(c.id));
  view(S.lesson(i + 1, CH.length), () => lesson(i), `<div class="crumb">${mi >= 0 ? (mi + 1) + ' · ' + S.mods[mi][0] : ''}</div><h2>${c.t}</h2>${c.b}${lk ? `<div class="bar"><button class="btn ghost" id="lk">${S.links[lk]}</button></div>` : ''}
   <div class="bar"><button class="btn ghost" id="pv" ${i ? '' : 'disabled'}>${S.prev}</button><button class="btn" id="nx">${i < CH.length - 1 ? S.next : S.backAcad}</button></div>`);
  if (lk) $('#lk', body).onclick = GO[lk];
  $('#pv', body).onclick = () => { stack.pop(); lesson(i - 1); };
  $('#nx', body).onclick = () => { stack.pop(); i < CH.length - 1 ? lesson(i + 1) : (stack = [], home()); };
}

/* ---------------- charts ---------------- */
function charts(E = BJ.eu) {
  view(S.tiles.charts[0], () => charts(E), `<div class="seg2"><button data-e="0" class="${E ? '' : 'on'}">${S.am}</button><button data-e="1" class="${E ? 'on' : ''}">${S.eu}</button></div>${chartsHTML(E)}`);
  body.querySelectorAll('.seg2 button').forEach(b => b.onclick = () => { stack.pop(); charts(b.dataset.e === '1'); });
}

/* ---------------- strategy drill ---------------- */
const sd = { n: 0, ok: 0, streak: 0, best: store.get('bj-sd-best', 0), E: null };
function genHand() {
  const r = Math.random(), up = pick(UPS);
  if (r < .3) { const pv = pick([2,3,4,5,6,7,8,9,10,11,11,8,9]); return { cards: [rankOf(pv), rankOf(pv)], up, pv, soft: pv === 11, t: pv === 11 ? 12 : pv * 2 }; }
  if (r < .58) { const k = pick([2,3,4,5,6,7,7,7,8]); return { cards: ['A', rankOf(k)].sort(() => Math.random() - .5), up, pv: 0, soft: true, t: 11 + k }; }
  let t = pick([8,9,9,10,10,11,11,12,12,12,13,13,14,14,15,15,15,16,16,16,17]), a, b;
  do { a = 2 + rnd(9); b = t - a; } while (b < 2 || b > 10 || a === b);
  return { cards: [rankOf(a), rankOf(b)], up, pv: 0, soft: false, t };
}
function stratDrill() {
  if (sd.E === null) sd.E = BJ.eu;
  const E = sd.E, h = genHand(), o = { double: E ? (!h.soft && h.t >= 9 && h.t <= 11 && !(h.pv && h.pv !== 5)) || h.pv === 5 : true, split: !!h.pv, surr: !E };
  const best = BJ.bsMove(h.t, h.soft, h.pv, h.up, o, E), why = BJ.whyMove(best, h.t, h.soft, h.pv, h.up, E, o, L);
  const lab = h.pv ? S.pair(h.pv) : h.soft ? S.softT(h.t) : S.hardT(h.t);
  view(S.tiles.strat[0], stratDrill, `<div class="seg2"><button data-e="0" class="${E ? '' : 'on'}">${S.am}</button><button data-e="1" class="${E ? 'on' : ''}">${S.eu}</button></div>
   <div class="stats"><span>${S.streak} ${sd.streak}</span><span>${S.best} ${sd.best}</span><span>${S.of(sd.n ? Math.round(sd.ok / sd.n * 100) : 0, sd.n)}</span></div>
   <div class="felt"><div class="lb">${S.dShows}</div><div class="tbl" id="dl"></div><div class="lb" style="margin-top:8px">${S.yHand}</div><div class="tbl" id="pl"></div><span class="tot">${lab}</span></div>
   <div class="acts">${Object.keys(S.act).map(a => `<button data-a="${a}" ${o[a] === false || (a === 'surr' && !o.surr) ? 'disabled' : ''}>${S.act[a]}</button>`).join('')}</div><div id="fb"></div>`);
  $('#dl', body).append(card(rankOf(h.up) + pick(SUITS), 60), card('back', 60));
  h.cards.forEach(r => $('#pl', body).append(card(r + pick(SUITS), 64)));
  body.querySelectorAll('.seg2 button').forEach(b => b.onclick = () => { sd.E = b.dataset.e === '1'; stack.pop(); stratDrill(); });
  body.querySelectorAll('.acts button').forEach(b => b.onclick = () => {
    const a = b.dataset.a, good = a === best; sd.n++; if (good) { sd.ok++; sd.streak++; if (sd.streak > sd.best) { sd.best = sd.streak; store.set('bj-sd-best', sd.best); } BJ.sound.clack(); } else { sd.streak = 0; BJ.sound.lose(); }
    body.querySelectorAll('.acts button').forEach(x => { x.disabled = true; if (x.dataset.a === best) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
    $('#fb', body).innerHTML = `<div class="fb"><div class="v" style="color:${good ? '#7fe0a0' : '#ffb4a8'}">${good ? S.correct(S.play[best]) : S.theplay(S.play[best])}</div>${why}</div><div class="bar"><button class="btn" id="nx">${S.nextHand}</button></div>`;
    $('#nx', body).onclick = () => { stack.pop(); stratDrill(); };
  });
}

/* ---------------- count drill ---------------- */
let flashT = null; const stopFlash = () => { clearTimeout(flashT); flashT = null; };
const cd = { n: 20, sp: 1.0 };
function countDrill() {
  stopFlash();
  view(S.tiles.count[0], countDrill, `<p class="lead">${S.cdLead}</p>
   <div class="tags" style="margin-bottom:14px"><span class="p">2–6 +1</span><span>7–9 0</span><span class="m">10–${L === 'fr' ? 'As' : 'A'} −1</span></div>
   <div class="sec">${S.nCards}</div><div class="seg2" id="cn">${[10, 20, 30, 52].map(n => `<button data-n="${n}" class="${cd.n === n ? 'on' : ''}">${n === 52 ? S.fullDeck : n}</button>`).join('')}</div>
   <div class="sec">${S.speed}</div><div class="seg2" id="cs">${[1.4, 1.0, .6, .35].map((s, k) => `<button data-s="${s}" class="${cd.sp === s ? 'on' : ''}">${S.speeds[k]}</button>`).join('')}</div>
   <div class="bar"><button class="btn" id="go">${S.go}</button></div>`);
  $('#cn', body).onclick = e => { const b = e.target.closest('button'); if (b) { cd.n = +b.dataset.n; stack.pop(); countDrill(); } };
  $('#cs', body).onclick = e => { const b = e.target.closest('button'); if (b) { cd.sp = +b.dataset.s; stack.pop(); countDrill(); } };
  $('#go', body).onclick = runCount;
}
function runCount() {
  const deck = []; for (const r of ['2','3','4','5','6','7','8','9','10','J','Q','K','A']) for (const s of SUITS) deck.push(r + s);
  deck.sort(() => Math.random() - .5); const seq = deck.slice(0, cd.n); let i = 0;
  view(S.tiles.count[0], runCount, `<div class="stats"><span id="ci">0 / ${seq.length}</span></div><div class="felt" style="min-height:230px;display:grid;place-items:center"><div id="cc"></div></div>`);
  const step = () => { if (!$('#cc', body)) return; if (i >= seq.length) return askCount(seq); const c = $('#cc', body); c.innerHTML = ''; c.append(card(seq[i], 120)); $('#ci', body).textContent = `${i + 1} / ${seq.length}`; BJ.sound.flick(); i++; flashT = setTimeout(step, cd.sp * 1000); };
  flashT = setTimeout(step, 500);
}
function askCount(seq) {
  const rc = seq.reduce((s, k) => s + BJ.hilo(k.slice(0, -1)), 0); let g = 0;
  view(S.tiles.count[0], () => askCount(seq), `<p class="lead" style="text-align:center">${S.askRC}</p><div class="step"><button id="m">−</button><div class="big" id="g">0</div><button id="p">+</button></div><div class="bar"><button class="btn" id="ok">${S.check}</button></div><div id="fb"></div>`);
  const upd = () => $('#g', body).textContent = (g > 0 ? '+' : '') + g;
  $('#m', body).onclick = () => { g--; upd(); }; $('#p', body).onclick = () => { g++; upd(); };
  $('#ok', body).onclick = () => {
    const good = g === rc; good ? BJ.sound.win() : BJ.sound.lose();
    const lows = seq.filter(k => BJ.hilo(k.slice(0, -1)) > 0).length, highs = seq.filter(k => BJ.hilo(k.slice(0, -1)) < 0).length;
    $('#fb', body).innerHTML = `<div class="fb"><div class="v" style="color:${good ? '#7fe0a0' : '#ffb4a8'}">${good ? S.perfect : S.was((rc > 0 ? '+' : '') + rc)}</div>${S.breakdown(lows, highs)}${good ? '' : S.slow}</div><div class="bar"><button class="btn ghost" id="st">${S.settings}</button><button class="btn" id="ag">${S.again}</button></div>`;
    $('#ok', body).disabled = true; $('#ag', body).onclick = () => { stack.pop(); runCount(); }; $('#st', body).onclick = () => { stack = []; home(); countDrill(); };
  };
}

/* ---------------- true count drill ---------------- */
const td = { n: 0, ok: 0 };
function tcDrill() {
  const dk = pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]), tc = pick([-3, -2, -1, 0, 1, 1, 2, 2, 3, 3, 4, 5, 6]), rc = Math.round(tc * dk + (Math.random() - .5) * dk * .6);
  const ans = Math.round(rc / dk), opts = [...new Set([ans, ans + 1, ans - 1, ans + 2, ans - 2])].slice(0, 4).sort(() => Math.random() - .5);
  const num = x => L === 'fr' ? String(x).replace('.', ',') : String(x), sg = v => (v > 0 ? '+' : '') + v;
  view(S.tiles.tc[0], tcDrill, `<div class="stats"><span>${S.of(td.n ? Math.round(td.ok / td.n * 100) : 0, td.n)}</span></div>
   <div class="felt"><div class="lb">${S.rcL}</div><div class="big">${sg(rc)}</div><div class="lb">${S.dkL}</div><div class="big" style="font-size:34px">${num(dk)}</div></div>
   <p style="text-align:center;margin-top:12px">${S.tcQ}</p><div class="opts4">${opts.map(v => `<button data-v="${v}">${sg(v)}</button>`).join('')}</div><div id="fb"></div>`);
  body.querySelectorAll('.opts4 button').forEach(b => b.onclick = () => {
    const v = +b.dataset.v, good = v === ans; td.n++; if (good) { td.ok++; BJ.sound.clack(); } else BJ.sound.lose();
    body.querySelectorAll('.opts4 button').forEach(x => { x.disabled = true; if (+x.dataset.v === ans) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
    $('#fb', body).innerHTML = `<div class="fb"><div class="v" style="color:${good ? '#7fe0a0' : '#ffb4a8'}">${good ? S.right : S.tcIs(sg(ans))}</div>${sg(rc)} ÷ ${num(dk)} = ${num((rc / dk).toFixed(2))}. ${S.tcAdv(ans)}</div><div class="bar"><button class="btn" id="nx">${S.nextQ}</button></div>`;
    $('#nx', body).onclick = () => { stack.pop(); tcDrill(); };
  });
}

/* ---------------- index flashcards ---------------- */
const id = { n: 0, ok: 0 };
function idxDrill() {
  const all = [['INS', 11, 3, 'insurance'], ...BJ.I18, ...BJ.FAB4.map(([a, u, i]) => [a, u, i, 'surr'])], q = pick(all);
  const [a, u, i, m] = q, hit = m === 'hit', tc = hit ? i - 1 - rnd(2) : i + rnd(3), fire = Math.random() < .7, shown = fire ? tc : (hit ? i + 1 + rnd(2) : i - 1 - rnd(2));
  const hand = a === 'INS' ? S.ins : a === 'P10' ? S.pair10(u) : S.hardVs(a, u);
  let base;
  if (a === 'INS') base = 'decline';
  else { const pv = a === 'P10' ? 10 : 0, t = a === 'P10' ? 20 : a; base = BJ.bsMove(t, false, pv, u, { double: true, split: !!pv, surr: true }, false); if (base === 'surr') base = 'hit'; }
  const right = fire ? m : base;
  const choices = a === 'INS' ? ['insurance', 'decline'] : [...new Set([m, base, 'hit', 'stand'])].slice(0, 4);
  const NM = { ...S.play, insurance: S.takeIns, decline: S.decline }, sg = v => (v > 0 ? '+' : '') + v;
  view(S.tiles.idx[0], idxDrill, `<div class="stats"><span>${S.of(id.n ? Math.round(id.ok / id.n * 100) : 0, id.n)}</span></div>
   <div class="felt"><div class="lb">${hand}</div><div class="big" style="font-size:30px;margin-top:10px">${S.tcBig(sg(shown))}</div><div class="lb" style="text-transform:none;letter-spacing:0">${S.basic}${NM[base]}</div></div>
   <div class="opts4">${choices.map(c => `<button data-c="${c}">${NM[c]}</button>`).join('')}</div><div id="fb"></div>`);
  body.querySelectorAll('.opts4 button').forEach(b => b.onclick = () => {
    const good = b.dataset.c === right; id.n++; if (good) { id.ok++; BJ.sound.clack(); } else BJ.sound.lose();
    body.querySelectorAll('.opts4 button').forEach(x => { x.disabled = true; if (x.dataset.c === right) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
    const rule = a === 'INS' ? S.insRule : S.rule(hand, NM[m], hit, sg(i));
    $('#fb', body).innerHTML = `<div class="fb"><div class="v" style="color:${good ? '#7fe0a0' : '#ffb4a8'}">${good ? S.right : NM[right]}</div>${rule}</div><div class="bar"><button class="btn" id="nx">${S.nextQ}</button></div>`;
    $('#nx', body).onclick = () => { stack.pop(); idxDrill(); };
  });
}

/* ---------------- coach at the table ---------------- */
function coachStart() { tab = 2; store.set('bj-acad-tab', 2); stack = []; home(); }

function openLesson(id) { open(); loadLessons(() => { const i = CH.findIndex(c => c.id === id); if (i >= 0) { stack = []; lesson(i); } }); }
window.Academy = { open, close, openLesson };
})();
