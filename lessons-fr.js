/* Académie du Blackjack — la Bible du blackjack, édition française. H fournit les tableaux générés par le moteur du jeu. */
(window.ACAD_LESSONS = window.ACAD_LESSONS || {}).fr = H => [
{ id: 'basics', t: 'Le jeu en une minute', s: 'Le but, la valeur des cartes, mains dures et souples', b: `
<p class="lead">Le blackjack est un duel entre vous et le croupier. Les autres joueurs de la table ne comptent pas : chacun joue son propre duel.</p>
<h3>Le but, en clair</h3>
<p>Vous voulez une main <b>plus proche de 21 que celle du croupier</b>, sans dépasser 21. Dépasser 21, c'est <b>sauter</b> (on dit aussi « faire bust »), et une main qui saute perd immédiatement.</p>
<p>Il y a trois façons de gagner : avoir un total plus élevé que le croupier, voir le croupier sauter alors que vous êtes encore en jeu, ou avoir un blackjack alors qu'il n'en a pas. Si vous finissez au même total, c'est une <b>égalité</b> : on vous rend votre mise.</p>
<h3>Ce que vaut chaque carte</h3>
<ul><li><b>Du 2 au 10</b> : leur chiffre.</li>
<li><b>Valet, Dame et Roi</b> valent 10. Avec les 10, on les appelle les <b>cartes de valeur 10</b>. Il y en a 16 dans chaque jeu de 52 cartes — presque une carte sur trois. Retenez-le : cela explique la moitié de toute la stratégie.</li>
<li><b>L'As</b> vaut 1 ou 11, selon ce qui vous arrange. Vous n'avez jamais à choisir : le total utilise toujours la meilleure valeur.</li></ul>
<div class="tip ex"><b>Exemples.</b> Roi + 7 = 17. 5 + 4 + 9 = 18. As + 6 = 7 ou 17 : on dit « 17 ». As + 6 + 9 : 11 + 6 + 9 ferait 26, donc l'As vaut 1 et la main fait 16.</div>
<h3>Mains dures et mains souples</h3>
<p>C'est le mot le plus important du cours. Une main est <b>souple</b> quand elle contient un As compté 11. As + 6, c'est un « 17 souple ». Une main souple <b>ne peut pas sauter avec une carte de plus</b> : si la carte est grosse, l'As redescend simplement à 1.</p>
<p>Toutes les autres mains sont <b>dures</b> : 10 + 7 est un « 17 dur ». Un 17 dur saute avec n'importe quelle carte à partir du 5. Même total, main complètement différente : c'est pourquoi la stratégie les traite à part.</p>
<h3>Le blackjack</h3>
<p>Un As et une carte de valeur 10 <b>comme deux premières cartes</b>, c'est un blackjack (on dit aussi une « main naturelle »). Il bat toutes les autres mains, y compris un 21 fait en trois cartes ou plus, et il paie <b>3 contre 2</b> : misez 10 €, gagnez 15 €. Vous en recevez un environ une main sur 21.</p>
<h3>Le déroulement d'une donne</h3>
<ol><li>Vous placez votre mise.</li><li>Chacun reçoit deux cartes face visible. Le croupier montre une carte, sa <b>carte visible</b> ; en règles américaines, sa deuxième carte reste face cachée (la <b>carte cachée</b>).</li>
<li>Vous jouez votre main avec les options ci-dessous.</li><li>Le croupier joue ensuite selon des règles fixes : il doit tirer jusqu'à avoir 17 ou plus.</li><li>Les mises sont payées.</li></ol>
<h3>Vos options</h3>
<ul><li><b>Tirer</b> — prendre une carte de plus. Vous pouvez tirer autant de fois que vous voulez.</li>
<li><b>Rester</b> — garder votre total et terminer votre tour.</li>
<li><b>Doubler</b> — doubler votre mise et recevoir <b>une seule</b> carte de plus. Seulement sur vos deux premières cartes.</li>
<li><b>Séparer</b> — avec une paire, faire deux mains, chacune avec sa propre mise.</li>
<li><b>Abandonner</b> — renoncer à la main et récupérer la moitié de la mise (règles américaines, deux premières cartes seulement).</li>
<li><b>Assurance</b> — un pari annexe proposé quand le croupier montre un As (la leçon 9 explique pourquoi la refuser).</li></ul>
<h3>D'où vient l'avantage du casino ?</h3>
<p>Le croupier n'a aucun choix — et pourtant il gagne un peu plus souvent. Pourquoi ? Parce que <b>vous jouez en premier</b>. Si vous sautez, vous perdez tout de suite, même si le croupier saute un instant plus tard. Ce « double bust » revient au casino à chaque fois. Vous en récupérez une partie grâce au paiement 3 contre 2 et aux options que le croupier n'a pas (doubler, séparer). La bonne stratégie, c'est justement l'art de bien utiliser ces options.</p>
<div class="tip rec"><b>À retenir</b><ul><li>Battre le total du croupier sans dépasser 21.</li><li>Les cartes de valeur 10, c'est presque une carte sur trois.</li><li>Souple = un As compté 11 = impossible de sauter avec une carte.</li><li>Vous jouez en premier : c'est l'avantage du casino.</li></ul></div>` },

{ id: 'table', t: 'Lire cette table', s: 'Les règles du jeu auquel vous jouez ici', b: `
<p class="lead">Les règles imprimées sur le tapis changent la bonne stratégie et ce que gagne le casino. Les lire prend dix secondes — faites-le toujours.</p>
<h3>Les règles de cette table</h3>
<table class="t"><tr><th>Règle</th><th>Cette table</th><th>Bon pour vous ?</th></tr>
<tr><td>Nombre de jeux</td><td>6, mélangés dans une boîte appelée le <b>sabot</b></td><td>Neutre</td></tr>
<tr><td>Mélange</td><td>Quand la <b>carte de coupe</b> jaune sort, vers 75 % du sabot</td><td>Important pour le comptage</td></tr>
<tr><td>17 souple du croupier</td><td>Le croupier <b>reste sur tous les 17</b>, souples compris (« S17 »)</td><td>Oui</td></tr>
<tr><td>Le blackjack paie</td><td>3 contre 2</td><td>Oui — le paiement normal, le bon</td></tr>
<tr><td>L'assurance paie</td><td>2 contre 1</td><td>Neutre (rarement intéressante)</td></tr>
<tr><td>Doubler</td><td>Sur deux cartes quelconques, et après une séparation (« DAS »)</td><td>Oui</td></tr>
<tr><td>Séparer</td><td>Jusqu'à 4 mains ; les As séparés reçoivent une carte chacun</td><td>Standard</td></tr>
<tr><td>Abandon</td><td>Abandon tardif (après la vérification du blackjack)</td><td>Oui</td></tr></table>
<h3>Pourquoi « le croupier reste sur 17 souple » compte</h3>
<p>Avec As + 6, le croupier a 17. Si la règle dit qu'il reste, il s'arrête sur 17 — un total final faible. Si elle dit qu'il tire, il a une chance de monter à 18–21. La version « tire sur 17 souple » vous coûte environ 0,2 % de plus. Préférez toujours les tables où le croupier reste.</p>
<h3>Règles américaines : le croupier vérifie</h3>
<p>Le croupier prend une deuxième carte face cachée. Quand sa carte visible est un As ou une carte de valeur 10, il regarde discrètement s'il a un blackjack. Si oui, la donne s'arrête aussitôt et vous ne perdez que votre mise de départ — vous n'avez pas eu le temps de doubler ni de séparer. Sinon, vous jouez en sachant qu'il n'a pas de blackjack.</p>
<h3>Règles européennes : pas de carte cachée</h3>
<p>Le croupier ne prend <b>qu'une seule carte</b> au départ et tire sa deuxième après que tous les joueurs ont fini. S'il fait alors blackjack, il gagne <b>tout ce que vous avez misé</b>, y compris l'argent ajouté en doublant ou en séparant. Pour limiter cela, les tables européennes n'autorisent en général le double que sur 9, 10 ou 11, et pas d'abandon. La leçon 10 explique comment adapter votre jeu.</p>
<div class="tip ex"><b>Changez de règles</b> avec les boutons American / European de l'écran titre. Le coach et les tableaux de stratégie suivent automatiquement.</div>
<h3>Les gestes</h3>
<p>Les vrais casinos exigent des gestes, car les caméras les enregistrent. Ce jeu reprend la même idée : <b>toucher</b> = tirer (comme taper sur le tapis), <b>glisser sur le côté</b> = rester (le geste de la main à plat), <b>glisser vers le haut</b> = doubler, <b>glisser vers le bas</b> = séparer, <b>appui long</b> = abandonner.</p>
<div class="tip rec"><b>À retenir</b><ul><li>À rechercher : 3 contre 2, croupier qui reste sur 17 souple, double après séparation, abandon.</li><li>Américain : le croupier vérifie, un blackjack ne vous prend jamais d'argent en plus.</li><li>Européen : son blackjack prend toutes vos mises — prudence contre un 10 ou un As.</li></ul></div>` },

{ id: 'edge', t: "L'avantage de la maison", s: 'Ce que c\'est et quelles règles le font varier', b: `
<p class="lead">L'avantage de la maison, c'est la part de chaque mise que le casino garde en moyenne. Au blackjack, elle est petite — si vous jouez bien.</p>
<h3>Ce que cela veut dire</h3>
<p>Un avantage de 0,5 % signifie que, sur un très grand nombre de mains, vous perdez en moyenne 50 centimes pour 100 € misés. Cela ne dit rien d'une soirée : en une séance, on peut gagner ou perdre beaucoup. C'est la moyenne autour de laquelle vos résultats se rangent avec le temps.</p>
<div class="tip ex"><b>Exemple.</b> Vous jouez 100 mains à 10 €. Vous avez misé 1 000 € au total. Avec 0,5 % d'avantage, votre perte attendue est de 5 € — le prix d'un café pour une heure de jeu. En jouant « au feeling », la même heure vous coûte 20 à 40 €.</div>
<h3>Cette table</h3>
<p>Avec une stratégie de base parfaite, un jeu à 6 jeux où le croupier reste sur 17 souple, où l'on peut doubler après séparation, où le blackjack paie 3 contre 2 et où l'abandon tardif est proposé a un avantage d'environ <b>0,4 %</b>. C'est l'un des meilleurs jeux d'un casino. À titre de comparaison, la roulette européenne prend 2,7 %.</p>
<h3>Comment chaque règle change l'avantage</h3>
<table class="t"><tr><th>Changement de règle</th><th class="n">Avantage</th></tr>
<tr><td>Blackjack payé 6 contre 5 au lieu de 3 contre 2</td><td class="n">+1,39 %</td></tr>
<tr><td>Le croupier tire sur 17 souple</td><td class="n">+0,22 %</td></tr>
<tr><td>Pas de double après séparation</td><td class="n">+0,14 %</td></tr>
<tr><td>Double seulement sur 9, 10 ou 11</td><td class="n">+0,09 %</td></tr>
<tr><td>Pas d'abandon tardif</td><td class="n">+0,08 %</td></tr>
<tr><td>Re-séparation des As autorisée</td><td class="n">−0,08 %</td></tr>
<tr><td>Pas de carte cachée (européen)</td><td class="n">+0,1 à 0,3 %</td></tr>
<tr><td>8 jeux au lieu d'un seul</td><td class="n">environ +0,6 %</td></tr></table>
<p>Les effets s'additionnent à peu près : partez du jeu de base et ajoutez ou retranchez.</p>
<h3>Le piège du 6 contre 5</h3>
<p>À une table 6 contre 5, un blackjack à 10 € paie 12 € au lieu de 15 €. Cela ressemble à un détail ; ce n'en est pas un. Ce seul changement coûte plus que toutes les autres mauvaises règles réunies et multiplie l'avantage du casino par environ quatre. Ces tables affichent souvent « un seul jeu » pour paraître attractives — le jeu unique ne compense pas.</p>
<div class="tip warn"><b>Erreur fréquente.</b> Croire que moins de jeux, c'est toujours mieux. Moins de jeux aide un peu ; le paiement et la règle du 17 souple comptent beaucoup plus.</div>
<div class="tip rec"><b>À retenir</b><ul><li>L'avantage est une moyenne sur beaucoup de mains, pas une prédiction pour ce soir.</li><li>Bonnes règles + stratégie de base ≈ 0,4–0,5 %.</li><li>Fuyez le 6 contre 5.</li></ul></div>` },

{ id: 'dealer', t: 'Le point faible du croupier', s: 'Ses chances de sauter selon sa carte', b: `
<p class="lead">Le croupier n'a aucun choix : il doit tirer jusqu'à 17. Sa carte visible en dit donc long sur la façon dont sa main va finir.</p>
<h3>Combien de fois le croupier saute</h3>
<table class="t"><tr><th>Le croupier montre</th><th class="n">Il saute</th><th>Lecture</th></tr>${H.bust}</table>
<p>Chiffres pour 6 jeux, croupier qui reste sur 17 souple. Pour un 10 ou un As, on suppose qu'il n'a pas de blackjack.</p>
<h3>Pourquoi un 5 ou un 6 est si faible</h3>
<p>Avec un 5 ou un 6, la carte cachée la plus probable est une carte de valeur 10 (une sur trois). Cela lui donne 15 ou 16 — les pires totaux possibles — et il <b>doit</b> tirer. Encore une carte de valeur 10 et il saute. C'est pour cela que le croupier saute plus de 4 fois sur 10 avec un 5 ou un 6.</p>
<h3>Pourquoi un 7 jusqu'à l'As est fort</h3>
<p>Avec un 7, une carte cachée de valeur 10 lui donne 17 : il s'arrête, sa main est faite. Avec un 10, un 10 dessous donne 20. Avec un As, il ne peut pas sauter sur sa deuxième carte et finit souvent entre 18 et 21.</p>
<h3>Les mains « raides »</h3>
<p>Les totaux durs de 12 à 16 sont des mains <b>raides</b> (en anglais « stiff »). Elles sont mauvaises parce qu'une seule carte de valeur 10 les fait sauter. Regardez vos chances de sauter si vous tirez :</p>
<table class="t"><tr><th>Votre total dur</th><th class="n">Saute si vous tirez</th></tr><tr><td>12</td><td class="n">31 %</td></tr><tr><td>13</td><td class="n">38 %</td></tr><tr><td>14</td><td class="n">46 %</td></tr><tr><td>15</td><td class="n">54 %</td></tr><tr><td>16</td><td class="n">62 %</td></tr></table>
<p>Toute la question avec une main raide est donc : <b>qui doit prendre le risque ?</b> Contre une carte faible (2 à 6), laissez-le au croupier : restez, et espérez qu'il saute. Contre une carte forte (7 à As), le croupier fera le plus souvent 17 ou plus ; si vous restez sur 15, vous perdrez la plupart du temps, donc il faut tenter de vous améliorer, même si vous sautez parfois.</p>
<div class="tip ex"><b>Un peu d'histoire.</b> En 1962, dans <i>Beat the Dealer</i>, le mathématicien Edward Thorp en donnait une version simple : si le croupier montre 2 à 6, ne risquez jamais de sauter ; s'il montre 7 à As, jouez comme le croupier. La stratégie de base actuelle est la version affinée et prouvée par ordinateur de cette idée.</div>
<div class="tip rec"><b>À retenir</b><ul><li>2 à 6 sont les « cartes faibles » du croupier ; 5 et 6 sont les pires pour lui.</li><li>7 à As sont fortes : il fait généralement sa main.</li><li>Avec une main raide, demandez-vous qui prend le risque.</li></ul></div>` },

{ id: 'hard', t: 'Stratégie de base : mains dures', s: 'Les règles essentielles, et pourquoi', b: `
<p class="lead">La stratégie de base, c'est la meilleure décision pour chaque main, calculée par ordinateur sur des milliards de donnes. Elle n'utilise que deux choses : vos cartes et la carte visible du croupier.</p>
<h3>Les règles des mains dures</h3>
<table class="t"><tr><th>Votre main</th><th>Que faire</th></tr>
<tr><td>8 ou moins</td><td>Toujours tirer — vous ne pouvez pas sauter</td></tr>
<tr><td>9</td><td>Doubler contre 3, 4, 5, 6 — sinon tirer</td></tr>
<tr><td>10</td><td>Doubler contre 2 à 9 — tirer contre 10 et As</td></tr>
<tr><td>11</td><td>Doubler contre 2 à 10 — tirer contre un As</td></tr>
<tr><td>12</td><td>Rester contre 4, 5, 6 — sinon tirer</td></tr>
<tr><td>13 à 16</td><td>Rester contre 2 à 6 — tirer contre 7 à As</td></tr>
<tr><td>17 ou plus</td><td>Toujours rester</td></tr></table>
<p>Avec l'abandon : abandonnez 16 contre 9, 10 ou As, et 15 contre un 10 (voir leçon 9). Si vous ne pouvez pas doubler (après avoir tiré, par exemple), tirez simplement.</p>
<h3>Apprenez-la en trois blocs</h3>
<ol><li><b>Les petites mains (8 ou moins)</b> : toujours tirer. Rien à réfléchir.</li>
<li><b>Les mains à doubler (9, 10, 11)</b> : plus votre départ est fort, plus vous doublez contre de cartes : 9 → 3 à 6, 10 → 2 à 9, 11 → 2 à 10.</li>
<li><b>Les mains raides (12 à 16)</b> : rester contre les cartes faibles, tirer contre les cartes fortes. Une seule exception : 12 tire contre 2 et 3.</li></ol>
<h3>Pourquoi tirer à 12 contre un 2 ou un 3 ?</h3>
<p>Deux raisons. D'abord, 12 est la main raide qui saute le moins : seules les cartes de valeur 10 (31 %) la font sauter. Ensuite, le 2 et le 3 sont les moins faibles des « cartes faibles » — le croupier saute 35 à 37 % du temps, pas 40 à 42 % comme avec 4 à 6. La petite chance de vous améliorer vaut le risque ici.</p>
<h3>Pourquoi tirer à 16 contre un 10 alors qu'on va sûrement sauter ?</h3>
<p>Parce que rester est encore pire. Contre un 10, le croupier fait le plus souvent 17 ou plus, et votre 16 perd. Les deux options perdent souvent, mais tirer perd un peu moins. Encore mieux : abandonnez-la quand c'est possible.</p>
<div class="tip ex"><b>Exemple commenté.</b> Vous avez 10 + 3 = 13 et le croupier montre un 6. Règle : 13 contre 2 à 6 → rester. En clair : le croupier va probablement devoir tirer sur une main raide lui aussi, et il saute 42 % du temps. Ne risquez pas votre main — laissez-lui le risque.</div>
<div class="tip warn"><b>Erreurs fréquentes.</b> Rester sur 12 contre un 2 ou un 3 « parce que c'est une carte faible ». Ne pas doubler 11 contre un 10 « parce que le croupier a une carte forte ». Tirer à 13 contre un 6 « parce que 13 c'est peu ». Le tableau a déjà pesé tout cela.</div>
<div class="tip rec"><b>À retenir</b><ul><li>8 ou moins : tirer. 17 ou plus : rester.</li><li>9, 10, 11 : doubler contre les cartes faibles (contre davantage de cartes à mesure que la main monte).</li><li>Les mains raides restent contre 2–6, sauf 12 contre 2 et 3.</li></ul></div>` },

{ id: 'soft', t: 'Les mains souples', s: 'Profiter de la souplesse de l\'As', b: `
<p class="lead">Une main souple est une main avec un As compté 11. C'est un cadeau : vous pouvez prendre une carte sans aucun risque de sauter.</p>
<h3>Les règles des mains souples</h3>
<table class="t"><tr><th>Votre main</th><th>Que faire</th></tr>
<tr><td>A-2, A-3 (13, 14 souples)</td><td>Doubler contre 5, 6 — sinon tirer</td></tr>
<tr><td>A-4, A-5 (15, 16 souples)</td><td>Doubler contre 4, 5, 6 — sinon tirer</td></tr>
<tr><td>A-6 (17 souple)</td><td>Doubler contre 3 à 6 — sinon tirer</td></tr>
<tr><td>A-7 (18 souple)</td><td>Doubler contre 3 à 6 — rester contre 2, 7, 8 — tirer contre 9, 10, As</td></tr>
<tr><td>A-8, A-9 (19, 20 souples)</td><td>Toujours rester</td></tr></table>
<p>Si le double n'est pas permis (après avoir tiré, ou à une table européenne), tirez à la place — sauf le 18 souple, qui reste alors.</p>
<h3>Pourquoi doubler une main souple ?</h3>
<p>Contre un 4, 5 ou 6, le croupier saute plus de 4 fois sur 10. Une main souple ne peut pas sauter avec une carte : doubler met simplement plus d'argent sur la table au moment où le croupier est le plus faible. Même si votre carte est petite, vous gardez une bonne chance que le croupier saute.</p>
<h3>Ne restez jamais sur 17 souple</h3>
<p>Le 17 souple ressemble à 17, mais 17 est un total médiocre : le croupier doit atteindre au moins 17, donc au mieux vous faites égalité. Et prendre une carte ne vous coûte rien — vous ne pouvez pas sauter. Tirez (ou doublez contre 3 à 6).</p>
<h3>Le 18 souple : la main la plus piégeuse</h3>
<p>18 est une main gagnante contre une carte faible du croupier — on double donc pour gagner plus. Contre 7 ou 8, 18 est devant le résultat le plus probable du croupier (17 ou 18) : on reste. Contre 9, 10 ou As, 18 est derrière : le croupier finit souvent à 19 ou 20. Comme une carte ne peut pas vous faire sauter, on tire pour tenter de s'améliorer.</p>
<div class="tip ex"><b>Exemple commenté.</b> As + 7 contre un 9. Beaucoup de joueurs restent : « 18, c'est bien ! ». Mais contre un 9, le croupier atteindra souvent 19. Tirer vous donne une chance gratuite de faire 19, 20 ou 21 — et si vous tirez une grosse carte, l'As redevient 1 et vous continuez.</div>
<h3>Les mains souples après avoir tiré</h3>
<p>Une main peut être souple avec trois cartes ou plus : As + 2 + 4 fait 17 souple. Jouez-la avec les mêmes règles (mais vous ne pouvez plus doubler). Elle cesse d'être souple quand l'As doit compter 1 : As + 6 + 9 est un 16 dur.</p>
<div class="tip rec"><b>À retenir</b><ul><li>Une main souple ne peut pas sauter avec une carte.</li><li>Doublez les mains souples contre les cartes faibles du croupier.</li><li>Jamais rester sur 17 souple. 18 souple : doubler / rester / tirer selon le croupier.</li></ul></div>` },

{ id: 'pairs', t: 'Séparer les paires', s: 'Toujours, jamais et parfois', b: `
<p class="lead">Avec deux cartes de même valeur, vous pouvez les séparer en deux mains. Chaque main reçoit une nouvelle carte et sa propre mise, égale à la première.</p>
<h3>Les règles</h3>
<table class="t"><tr><th>Paire</th><th>Que faire</th></tr>
<tr><td><b>A-A</b></td><td>Toujours séparer</td></tr><tr><td><b>8-8</b></td><td>Toujours séparer</td></tr>
<tr><td>10-10</td><td>Ne jamais séparer — rester sur 20</td></tr><tr><td>5-5</td><td>Ne jamais séparer — la jouer comme un 10 (doubler contre 2 à 9)</td></tr>
<tr><td>9-9</td><td>Séparer contre 2–6, 8, 9 — rester contre 7, 10, As</td></tr>
<tr><td>7-7</td><td>Séparer contre 2–7 — sinon tirer</td></tr><tr><td>6-6</td><td>Séparer contre 2–6 — sinon tirer</td></tr>
<tr><td>4-4</td><td>Séparer contre 5, 6 (si l'on peut doubler après séparation) — sinon tirer</td></tr>
<tr><td>2-2, 3-3</td><td>Séparer contre 2–7 — sinon tirer</td></tr></table>
<h3>Les deux « toujours »</h3>
<p><b>Les As</b> : ensemble ils font un 12 souple, une main pauvre. Séparés, chaque As démarre une nouvelle main à 11 — et une carte de valeur 10 sur l'un ou l'autre donne 21. Vous ne recevez qu'une carte sur chaque As séparé, et un 21 fait ainsi paie 1 contre 1, pas comme un blackjack. C'est quand même la meilleure séparation du jeu.</p>
<p><b>Les 8</b> : ensemble ils font 16, le pire total du blackjack. Séparées, chaque main part de 8 — pas génial, mais bien mieux que 16. Contre un 10 ou un As, séparer les 8 perd encore de l'argent en moyenne… mais perd <b>moins</b> que jouer 16. Choisir la plus petite perte fait partie de la bonne stratégie.</p>
<h3>Les deux « jamais »</h3>
<p><b>Les 10</b> : 20 gagne la plupart du temps. Le casser en deux mains qui partent de 10, c'est jeter une victoire presque sûre. <b>Les 5</b> : ensemble ils font 10, une excellente main à doubler. Un 5 seul serait un mauvais départ.</p>
<h3>Les « parfois » : le croupier décide</h3>
<p>Les petites paires (2, 3, 6, 7) se séparent contre les cartes faibles du croupier : vous mettez plus d'argent en jeu pendant qu'il risque de sauter, et chaque main part mieux que la paire. Contre les cartes fortes, vous mettriez juste plus d'argent sur deux mains faibles.</p>
<p><b>Les 9</b> sont le cas intéressant. Contre un 7, on reste : le croupier finit le plus souvent à 17, et votre 18 le bat déjà. Contre un 10 ou un As, votre 18 est derrière, mais deux mains qui partent de 9 seraient encore pires — on garde le 18.</p>
<div class="tip ex"><b>Exemple commenté.</b> 6-6 contre un 5. Comme main, 12 contre 5 → rester. Séparée, vous avez deux mains qui partent de 6 contre un croupier qui saute 42 % du temps, et vous pourrez doubler l'une ou l'autre si vous tirez un 4 ou un 5. Deux fois plus d'argent dans la meilleure situation possible.</div>
<div class="tip warn"><b>Erreurs fréquentes.</b> Séparer les 10 « pour gagner deux fois ». Ne pas séparer les 8 contre un 10 « parce que je vais perdre deux fois ». Séparer les 5.</div>
<div class="tip rec"><b>À retenir</b><ul><li>Toujours les As et les 8. Jamais les 10 et les 5.</li><li>Petites paires : séparer contre les cartes faibles du croupier.</li><li>Les 9 : séparer, sauf contre 7, 10 et As.</li></ul></div>` },

{ id: 'double', t: 'Doubler', s: 'Miser plus au bon moment', b: `
<p class="lead">Doubler, c'est l'arme des bons joueurs. Vous doublez votre mise quand vous avez l'avantage, et vous acceptez en échange une seule carte.</p>
<h3>L'idée</h3>
<p>On double quand deux choses sont vraies : <b>une seule carte vous donnera très souvent une main forte</b>, et <b>le croupier risque de finir faible ou de sauter</b>. Dans ces moments-là, vous êtes favori — vous voulez donc plus d'argent sur la table.</p>
<h3>Les mains à doubler</h3>
<ul><li><b>11</b> — le meilleur double de tous. N'importe quelle carte de valeur 10 (presque une sur trois) donne 21 ; un 7, 8 ou 9 donne encore 18 à 20. Doublez contre tout sauf un As.</li>
<li><b>10</b> — presque aussi bon : une carte de valeur 10 donne 20. Doublez contre 2 à 9. Pas contre 10 ou As, qui partent aussi fort que vous.</li>
<li><b>9</b> — seulement contre les cartes les plus faibles, 3 à 6. Avec un 2, le croupier est un peu trop fort.</li>
<li><b>13 à 18 souples</b> — contre les cartes faibles (voir leçon 6). Votre carte ne peut pas vous faire sauter, et le croupier saute souvent.</li></ul>
<h3>Pourquoi une seule carte ?</h3>
<p>C'est le prix du double. Avec 11 ou 10, ce n'est pas gênant : vous vous arrêteriez souvent après une carte de toute façon. C'est aussi pour cela qu'on ne double jamais 12 ou plus : une seule carte vous ferait trop souvent sauter ou vous laisserait bloqué sur un total faible.</p>
<div class="tip ex"><b>Exemple commenté.</b> Vous misez 10 € et recevez 6 + 5 = 11 contre un 6 du croupier. Vous doublez : votre mise passe à 20 €. Même si votre carte est petite, le croupier saute 42 % du temps. Sur beaucoup de mains, ce double rapporte bien plus que de simplement tirer.</div>
<h3>Doubler après une séparation</h3>
<p>À cette table, vous pouvez doubler une main issue d'une séparation. Exemple : vous séparez des 8 et recevez un 3 sur le premier — vous avez 11. Doublez-le comme n'importe quel 11. C'est cette règle qui rend rentable la séparation des petites paires.</p>
<div class="tip warn"><b>Erreur fréquente : la timidité.</b> Beaucoup de joueurs renoncent aux doubles par peur de perdre deux fois. Mais chaque double correct est un pari où vous avez l'avantage. S'en priver est l'une des habitudes les plus coûteuses au blackjack.</div>
<div class="tip rec"><b>À retenir</b><ul><li>11 : doubler sauf contre un As. 10 : contre 2–9. 9 : contre 3–6.</li><li>Les mains souples se doublent contre les cartes faibles.</li><li>Un double correct est votre meilleur pari de la soirée : faites-le.</li></ul></div>` },

{ id: 'surr', t: "L'abandon et l'assurance", s: 'Les deux options les plus mal comprises', b: `
<h3>L'abandon : perdre moins, volontairement</h3>
<p class="lead">Abandonner, c'est renoncer à sa main et récupérer la moitié de sa mise. Cela ressemble à de la lâcheté ; bien utilisé, c'est des mathématiques pures.</p>
<p>À cette table, c'est l'<b>abandon tardif</b> : le croupier vérifie d'abord s'il a un blackjack, puis vous pouvez abandonner sur vos deux premières cartes. Utilisez-le seulement pour ces mains :</p>
<ul><li><b>16</b> dur contre 9, 10 ou As (mais séparez toujours 8-8).</li><li><b>15</b> dur contre un 10.</li></ul>
<p>Pourquoi ? Ces mains gagnent si rarement qu'en moyenne, elles perdent plus de la moitié de la mise si on les joue. L'abandon perd exactement la moitié — c'est donc l'option la moins chère.</p>
<div class="tip ex"><b>Exemple.</b> Vous misez 20 € avec 10 + 6 contre un 10 du croupier. En jouant la main, vous perdez en moyenne un peu plus de 10 €. Abandonner coûte exactement 10 €. Sur des centaines de mains, la différence s'additionne.</div>
<div class="tip warn"><b>N'en abusez pas.</b> Abandonner 12, 13 ou 14 est une erreur : ces mains perdent, mais moins de la moitié du temps en moyenne.</div>
<h3>L'assurance : un pari à refuser</h3>
<p>Quand le croupier montre un As, vous pouvez parier jusqu'à la moitié de votre mise qu'il a un blackjack. S'il l'a, l'assurance paie 2 contre 1 ; sinon, vous la perdez.</p>
<p>Pour être à l'équilibre sur un pari payé 2 contre 1, il faut gagner plus d'une fois sur trois. La vraie question est donc : <b>la carte cachée est-elle un 10 plus d'une fois sur trois ?</b></p>
<p>Dans un sabot neuf de 6 jeux, il y a 96 cartes de valeur 10. Avec l'As visible, 311 cartes restent inconnues : la probabilité d'un 10 est de 96 ÷ 311 = <b>30,9 %</b> — moins d'une sur trois. En moyenne, l'assurance perd environ <b>7,4 %</b> de ce que vous y mettez.</p>
<h3>« Even money »</h3>
<p>Si vous avez un blackjack et que le croupier montre un As, il vous proposera « even money » : un gain sûr à 1 contre 1, tout de suite. C'est exactement le même pari que l'assurance, simplement bien présenté. Refusez-le aussi : sur la durée, vous gagnez plus en tentant votre 3 contre 2.</p>
<div class="tip cnt"><b>L'exception du compteur.</b> Quand beaucoup de petites cartes sont déjà sorties, la proportion de 10 augmente. À un <b>true count de +3 ou plus</b> (leçon 12), plus d'un tiers des cartes restantes sont des 10 — l'assurance devient un bon pari. C'est le coup de comptage le plus précieux de tous.</div>
<div class="tip rec"><b>À retenir</b><ul><li>Abandon : 16 contre 9, 10, As et 15 contre 10. Rien d'autre.</li><li>Assurance et even money : non, sauf si vous comptez et que le true count est de +3 ou plus.</li></ul></div>` },

{ id: 'euro', t: 'Règles européennes (sans carte cachée)', s: 'S\'adapter contre un 10 ou un As', b: `
<p class="lead">Au blackjack européen, le croupier ne tire sa deuxième carte qu'après votre jeu. S'il fait alors blackjack, il gagne tout — y compris vos doubles et vos séparations.</p>
<h3>Ce qui change pour vous</h3>
<p>En règles américaines, si le croupier a blackjack, vous le savez tout de suite et ne perdez que votre première mise. En règles européennes, vous avez peut-être doublé ou séparé avant — et vous perdez tout. Ce risque n'existe que quand le croupier montre <b>un 10 ou un As</b>, les cartes qui peuvent faire blackjack. Contre 2 à 9, rien ne change.</p>
<h3>Les ajustements</h3>
<p>Contre un <b>10 ou un As</b>, évitez de mettre de l'argent en plus :</p>
<ul><li><b>Ne doublez pas 10 ou 11</b> — tirez simplement.</li>
<li><b>Ne séparez pas 8-8</b> — jouez-la comme un 16 dur et tirez (il n'y a pas d'abandon).</li>
<li><b>Séparez les As contre un 10</b>, mais pas contre un As.</li>
<li>Les autres paires : pas de séparation contre 10 ou As (c'était déjà le cas).</li></ul>
<p>Contre 2 à 9, jouez la stratégie de base normale, avec la restriction européenne : doubler uniquement sur 9, 10 ou 11 durs (pas de double sur main souple).</p>
<div class="tip ex"><b>Exemple.</b> 6 + 5 = 11 contre un 10 du croupier. Table américaine : doublez (il a déjà vérifié qu'il n'a pas de blackjack). Table européenne : tirez simplement — environ une fois sur treize, il retournera un blackjack et prendrait les deux mises.</div>
<h3>Ce que cela coûte</h3>
<p>L'absence de carte cachée coûte au joueur environ 0,1 à 0,3 % par rapport aux règles américaines. Ajoutez la restriction du double et l'absence d'abandon : le jeu européen est un peu plus cher — mais reste un bon jeu si vous appliquez les ajustements.</p>
<div class="tip rec"><b>À retenir</b><ul><li>Seulement contre 10 ou As : pas de double, pas de séparation (sauf les As contre un 10).</li><li>Contre 2 à 9 : stratégie normale, double uniquement sur 9–11.</li></ul></div>` },

{ id: 'count', t: 'Compter les cartes : pourquoi ça marche', s: 'Le comptage Hi-Lo', b: `
<p class="lead">Contrairement à la roulette, le blackjack a une mémoire : une carte jouée ne reviendra pas avant le mélange. Compter, c'est simplement garder une trace de ce qui reste.</p>
<h3>Quelles cartes vous aident ?</h3>
<p><b>Les 10 et les As aident le joueur :</b></p>
<ul><li>Plus de blackjacks. Les vôtres sont payés 3 contre 2, ceux du croupier ne prennent que votre mise.</li>
<li>Le croupier saute plus : il doit tirer sur ses 12–16, et un sabot riche le fait sauter.</li>
<li>Vos doubles sur 10 et 11 réussissent plus souvent.</li>
<li>L'assurance devient rentable.</li></ul>
<p><b>Les petites cartes (2 à 6) aident le croupier</b> : elles transforment ses mains raides en 17–21. Donc quand beaucoup de petites cartes sont sorties, le sabot restant est riche en 10 et en As — bon pour vous.</p>
<h3>Le comptage Hi-Lo</h3>
<p>Inutile de mémoriser chaque carte. On donne à chacune une valeur simple :</p>
<div class="tags"><span class="p">2 +1</span><span class="p">3 +1</span><span class="p">4 +1</span><span class="p">5 +1</span><span class="p">6 +1</span><span>7 0</span><span>8 0</span><span>9 0</span><span class="m">10 −1</span><span class="m">V D R −1</span><span class="m">As −1</span></div>
<p style="margin-top:10px">Partez de 0 après le mélange. À chaque carte qui apparaît, ajoutez sa valeur. Ce total, c'est le <b>compte courant</b> (« running count »). Plus il est élevé, plus le sabot est riche en grosses cartes.</p>
<div class="tip ex"><b>Exemple.</b> Première donne : 5, Roi, 3, 8, As, 6, 2, 10. Cela fait +1 −1 +1 0 −1 +1 +1 −1 = <b>+1</b>. Donne suivante : 4, 6, 9, 3, 5 → +1 +1 0 +1 +1 = +4, donc le compte courant est maintenant <b>+5</b>.</div>
<p>Le système est <b>équilibré</b> : il y a autant de cartes à +1 (2 à 6, 20 par jeu) que de cartes à −1 (10 et As, 20 par jeu). Un jeu complet revient exactement à 0 — parfait pour vous vérifier.</p>
<h3>Comment s'entraîner</h3>
<ol><li>Apprenez les valeurs jusqu'à ne plus y penser.</li>
<li>Comptez un jeu de cartes, carte par carte. Vous devez finir à 0.</li>
<li>Accélérez : visez moins de 25 secondes par jeu, sans erreur.</li>
<li>Apprenez à annuler les paires d'un coup d'œil : un Roi et un 5 ensemble font 0.</li>
<li>Entraînez-vous ensuite dans le bruit et en parlant : à une vraie table, le comptage doit être invisible.</li></ol>
<p>Utilisez l'<b>exercice de comptage</b> de l'Académie, puis activez l'affichage Hi-Lo à la table pour vous vérifier main après main.</p>
<div class="tip warn"><b>Légal, mais mal vu.</b> Compter de tête est légal. Utiliser un appareil est illégal. Les casinos peuvent quand même refuser vos mises ou vous demander de partir.</div>
<div class="tip rec"><b>À retenir</b><ul><li>2–6 : +1. 7–9 : 0. 10–As : −1.</li><li>Compte positif = sabot riche en grosses cartes = bon pour vous.</li><li>Un jeu complet revient à 0.</li></ul></div>` },

{ id: 'tc', t: 'Le true count et la taille des mises', s: 'Du comptage à l\'argent', b: `
<p class="lead">Le compte courant vous dit combien de grosses cartes en trop il reste. Le true count (« compte réel ») vous dit à quel point elles sont concentrées — et c'est lui qui décide de vos mises.</p>
<h3>Pourquoi diviser ?</h3>
<p>Un compte courant de +6, ce sont 6 grosses cartes en trop. S'il ne reste qu'un jeu, ces 6 cartes changent beaucoup de choses. S'il en reste cinq, elles sont diluées. On divise donc par le nombre de jeux qui restent à jouer :</p>
<p style="text-align:center"><b>True count = compte courant ÷ jeux restants</b></p>
<div class="tip ex"><b>Exemples.</b> Compte courant +9, 3 jeux restants → true count +3. Compte courant +6, 4 jeux restants → +1,5. Compte courant −4, 2 jeux restants → −2.</div>
<h3>Estimer les jeux restants</h3>
<p>Regardez le bac de défausse : si environ 2 jeux ont été joués dans un sabot de 6, il en reste environ 4. Une précision au demi-jeu suffit. Dans ce jeu, l'affichage Hi-Lo indique les jeux restants pour vous entraîner l'œil.</p>
<h3>Ce que vaut le true count</h3>
<p>Règle pratique courante : chaque point de true count déplace l'avantage d'environ <b>un demi-pour-cent</b> en votre faveur. En partant d'environ −0,4 % au début du sabot :</p>
<table class="t"><tr><th>True count</th><th class="n">Votre avantage approximatif</th></tr><tr><td>0</td><td class="n">−0,4 %</td></tr><tr><td>+1</td><td class="n">à peu près l'équilibre</td></tr><tr><td>+2</td><td class="n">+0,6 %</td></tr><tr><td>+3</td><td class="n">+1,1 %</td></tr><tr><td>+5</td><td class="n">+2,1 %</td></tr></table>
<h3>Les mises : la vraie source du gain</h3>
<p>Compter rapporte parce que vous <b>misez peu quand le sabot est mauvais et beaucoup quand il est bon</b>. Une échelle simple pour 6 jeux :</p>
<table class="t"><tr><th>True count</th><th class="n">Mise</th></tr><tr><td>+1 ou moins</td><td class="n">1 unité</td></tr><tr><td>+2</td><td class="n">2 unités</td></tr><tr><td>+3</td><td class="n">4 unités</td></tr><tr><td>+4</td><td class="n">6 unités</td></tr><tr><td>+5 et plus</td><td class="n">8 unités</td></tr></table>
<h3>Bankroll et risque</h3>
<p>Même avec un avantage, les écarts sont énormes : on peut perdre pendant des jours. Un repère courant : une bankroll d'au moins <b>300 à 500 fois</b> votre mise minimale — 3 000 à 5 000 € pour des unités de 10 € — et les professionnels prévoient davantage.</p>
<p>Le <b>critère de Kelly</b> dit combien miser : une fraction de votre bankroll proportionnelle à votre avantage (au blackjack, à peu près votre avantage divisé par 1,3 environ). Avec 1 % d'avantage et 10 000 €, cela fait environ 75 €. Beaucoup de pros n'en misent que la moitié, pour réduire le risque de tout perdre (le <b>risque de ruine</b>).</p>
<div class="tip"><b>La pénétration compte.</b> Plus la carte de coupe est profonde, plus les comptes élevés apparaissent souvent. Un sabot coupé à 75 % (comme ici) est jouable ; à 50 %, il ne vaut presque plus la peine.</div>
<div class="tip cnt"><b>Le « wonging ».</b> L'idée de Stanford Wong : observer une table de derrière, compter, et ne s'asseoir que quand le compte est bon. On évite la plupart des mauvaises mains. Beaucoup de casinos interdisent de rejoindre une table en cours de sabot pour cette raison.</div>
<div class="tip rec"><b>À retenir</b><ul><li>True count = compte courant ÷ jeux restants.</li><li>Environ +0,5 % par point ; l'équilibre vers +1.</li><li>Le gain vient de l'écart de mises — et il faut une bankroll solide.</li></ul></div>` },

{ id: 'index', t: 'Les index : Illustrious 18 et Fab 4', s: 'Quand le comptage change le coup', b: `
<p class="lead">La stratégie de base est parfaite pour un sabot moyen. Quand le sabot est inhabituellement riche ou pauvre en grosses cartes, quelques décisions changent. L'« index » est le true count à partir duquel on change de coup.</p>
<h3>Comment lire un index</h3>
<p>Exemple : <b>16 contre 10, index 0</b>. La stratégie de base dit de tirer. Mais si le true count est de 0 ou plus, le sabot contient plus de 10 que d'habitude : tirer vous fera sauter plus souvent, et le croupier risque davantage de sauter lui aussi. Vous <b>restez</b>. En dessous de 0, vous tirez comme d'habitude.</p>
<p>Pour les coups marqués « sous », c'est l'inverse : <b>13 contre 2, index −1</b> signifie que vous restez normalement, mais tirez quand le true count est inférieur à −1 (le sabot est plein de petites cartes, tirer est plus sûr).</p>
<h3>Les Illustrious 18</h3>
<p>En 1986, Don Schlesinger a classé les index selon ce qu'ils rapportent. Les 18 meilleurs capturent l'essentiel du gain possible. L'assurance seule en vaut plus d'un tiers, et les trois premiers — l'assurance, 16 contre 10 et 15 contre 10 — près de 60 %.</p>
<table class="t"><tr><th>#</th><th>Main</th><th>Coup</th><th class="n">True count</th></tr><tr><td class="n">1</td><td>Assurance</td><td>La prendre</td><td class="n">+3</td></tr>${H.i18}</table>
<p>Valeurs pour le Hi-Lo, 6 jeux, croupier qui reste sur 17 souple. Le coup s'applique quand le true count atteint au moins l'index (ou passe en dessous pour les lignes « Tirer »).</p>
<h3>Les Fab 4 (si l'abandon est proposé)</h3>
<table class="t"><tr><th>Main</th><th>Coup</th><th class="n">True count</th></tr>${H.fab}</table>
<h3>Comment les apprendre</h3>
<ol><li>Commencez par les trois premiers : assurance à +3, 16 contre 10 à 0, 15 contre 10 à +4.</li><li>Ajoutez les séparations de 10 et 10 contre 10.</li><li>Puis le reste, quelques-uns à la fois, avec les fiches d'index.</li></ol>
<div class="tip cnt"><b>Entraînement en direct.</b> Activez le mode Coach et le compteur Hi-Lo dans les Options. Quand le true count atteint un index, le coach affiche le coup du compteur en bleu.</div>
<div class="tip rec"><b>À retenir</b><ul><li>Un index est le true count où le meilleur coup change.</li><li>Apprenez d'abord les 3 premiers : ils font l'essentiel de la valeur.</li></ul></div>` },

{ id: 'systems', t: 'Les autres systèmes de comptage', s: 'Hi-Lo, KO, Zen, Omega II…', b: `
<p class="lead">Le Hi-Lo n'est pas le seul comptage. D'autres donnent des valeurs différentes aux cartes pour être un peu plus précis — au prix d'une plus grande difficulté.</p>
<table class="t"><tr><th>Système</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>A</th></tr>
<tr><td>Hi-Lo</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>0</td><td>0</td><td>0</td><td>−1</td><td>−1</td></tr>
<tr><td>KO</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>+1</td><td>0</td><td>0</td><td>−1</td><td>−1</td></tr>
<tr><td>Hi-Opt II</td><td>+1</td><td>+1</td><td>+2</td><td>+2</td><td>+1</td><td>+1</td><td>0</td><td>0</td><td>−2</td><td>0</td></tr>
<tr><td>Omega II</td><td>+1</td><td>+1</td><td>+2</td><td>+2</td><td>+2</td><td>+1</td><td>0</td><td>−1</td><td>−2</td><td>0</td></tr>
<tr><td>Zen</td><td>+1</td><td>+1</td><td>+2</td><td>+2</td><td>+2</td><td>+1</td><td>0</td><td>0</td><td>−2</td><td>−1</td></tr>
<tr><td>Halves</td><td>+½</td><td>+1</td><td>+1</td><td>+1½</td><td>+1</td><td>+½</td><td>0</td><td>−½</td><td>−1</td><td>−1</td></tr></table>
<h3>Équilibré ou déséquilibré ?</h3>
<p>Les comptages <b>équilibrés</b> (Hi-Lo, Zen, Omega II, Halves) reviennent à 0 après un jeu complet. Ils demandent la division du true count. Les comptages <b>déséquilibrés</b> comme le <b>KO</b> (« Knock-Out ») comptent le 7 à +1, donc un jeu finit à +4. L'avantage : on peut éviter la division et miser directement d'après le compte courant, avec une valeur « clé » adaptée au nombre de jeux. Plus simple, un peu moins précis.</p>
<h3>Niveau 1, 2, 3</h3>
<p>Le niveau, c'est la plus grande valeur utilisée. Hi-Lo et KO sont de niveau 1 (seulement +1 et −1). Zen et Omega II sont de niveau 2 (+2 et −2). Halves est de niveau 3 (il utilise des demis). Les niveaux élevés suivent de plus près l'effet réel de chaque carte, mais ils sont plus lents, fatiguent plus vite et provoquent plus d'erreurs.</p>
<h3>L'As compté ou non ?</h3>
<p>Certains comptages donnent 0 à l'As (Hi-Opt II, Omega II) et tiennent un compte séparé des As. Compter l'As aide à doser les mises (les As font les blackjacks) ; l'ignorer aide les décisions de jeu. Les comptes annexes sont pour les experts.</p>
<div class="tip"><b>Notre conseil.</b> La vitesse et la précision comptent plus que la sophistication. La plupart des joueurs gagnent plus avec un Hi-Lo rapide et sans erreur qu'avec un comptage complexe joué lentement. Maîtrisez d'abord le Hi-Lo ; ne changez que si vous jouez beaucoup et voulez les derniers pour-cent.</div>
<div class="tip rec"><b>À retenir</b><ul><li>Hi-Lo : simple, équilibré, la référence.</li><li>KO : pas de division, un bon choix pour débuter.</li><li>Niveaux 2–3 : plus précis, plus exigeants.</li></ul></div>` },

{ id: 'beyond', t: 'Au-delà du comptage', s: 'Les techniques avancées', b: `
<p class="lead">On appelle « jeu à avantage » les moyens légaux de prendre l'avantage en utilisant les informations visibles à la table. Le comptage est le plus connu ; voici les autres — et leurs limites.</p>
<h3>Le jeu en équipe</h3>
<p>Des « observateurs » s'installent à plusieurs tables, misent le minimum et comptent. Quand un sabot devient très positif, ils font discrètement signe à un « gros joueur », qui arrive et mise gros. Personne ne montre d'écart de mises suspect. C'est ainsi que jouaient les célèbres équipes universitaires des années 1980 et 1990.</p>
<h3>Le suivi du mélange (« shuffle tracking »)</h3>
<p>Certains mélanges à la main mélangent mal : un groupe de 10 et d'As joués ensemble peut rester groupé après le mélange. Le joueur suit ce groupe et tente de le couper pour qu'il entre en jeu, ou de miser gros quand il arrive. Les mélanges modernes en plusieurs passes l'ont en grande partie rendu obsolète.</p>
<h3>Le repérage des As (« ace sequencing »)</h3>
<p>Le joueur mémorise les cartes placées juste avant un As dans la défausse. Après un mélange faible, quand ces « cartes clés » réapparaissent, l'As arrive probablement juste après. Savoir que votre première carte sera un As vaut un avantage d'environ 50 % sur cette main.</p>
<h3>La carte cachée aperçue (« hole carding »)</h3>
<p>Parfois, un croupier négligent laisse voir sa carte cachée un instant en la vérifiant. Connaître cette carte change complètement le jeu. C'est légal uniquement si vous ne touchez à rien, n'utilisez aucun appareil et n'êtes pas complice du croupier : vous utilisez seulement ce qu'il montre par accident.</p>
<h3>Le tri par les dos (« edge sorting »)</h3>
<p>Il s'agit de repérer de minuscules différences d'impression au dos des cartes. Des tribunaux l'ont considéré comme de la triche dans des affaires célèbres. À éviter.</p>
<h3>Comment les casinos se défendent</h3>
<ul><li>Les <b>mélangeurs automatiques en continu</b> remettent les cartes après chaque main : le comptage devient inutile.</li>
<li>Une <b>pénétration faible</b> : on remélange à la moitié du sabot.</li><li>L'<b>interdiction d'entrer en cours de sabot</b> contre le wonging.</li>
<li>Écarter un joueur (« vous pouvez jouer, mais pas au blackjack ») ou l'interdire d'établissement.</li></ul>
<div class="tip warn"><b>Ne trichez jamais.</b> Marquer les cartes, utiliser un appareil, s'entendre avec un croupier, changer sa mise après avoir vu les cartes : ce sont des délits. Le jeu à avantage s'arrête là où l'information est volée ou le jeu modifié.</div>
<div class="tip rec"><b>À retenir</b><ul><li>Légal : utiliser ce que tout le monde peut voir, avec sa tête.</li><li>Illégal : appareils, complicité, toucher au jeu.</li><li>Les mélangeurs automatiques rendent le comptage inutile — choisissez les jeux au sabot.</li></ul></div>` },

{ id: 'mind', t: 'Argent, idées reçues et état d\'esprit', s: 'Ce qui change vraiment vos résultats', b: `
<p class="lead">À la table, votre tête compte autant que votre stratégie. Voici les idées reçues les plus répandues, et les habitudes des bons joueurs.</p>
<h3>Les systèmes de mise ne marchent pas</h3>
<p>La Martingale (doubler la mise après chaque perte) promet un gain assuré. En réalité, on gagne souvent de petites sommes… jusqu'à ce qu'une série de pertes oblige à miser une fortune, ou bute sur le plafond de la table. Six pertes de suite en partant de 10 €, c'est une mise de 640 € pour regagner 10 €. Aucun système de mise ne change l'avantage du casino : il change seulement la façon de perdre.</p>
<h3>« Le croupier va forcément sauter »</h3>
<p>Les résultats passés ne veulent rien dire en eux-mêmes. Que le croupier ait sauté trois fois de suite ne dit rien de la main suivante — seules comptent les cartes encore dans le sabot, et c'est exactement ce que mesure le comptage.</p>
<h3>« Les mauvais joueurs de la table me coûtent cher »</h3>
<p>Un joueur qui tire alors qu'il ne devrait pas prend une carte qui serait allée à quelqu'un d'autre. Parfois une carte qui aurait sauvé le croupier, parfois une qui vous aurait aidé. En moyenne, c'est neutre : ses erreurs coûtent à <b>lui</b>, pas à vous. Même chose pour le joueur de la dernière place (« troisième base ») : il n'a pas à « protéger » la table.</p>
<h3>« Je suis dans une bonne série »</h3>
<p>Les séries existent, mais on ne les voit qu'après coup. Augmenter ses mises parce qu'on « se sent en veine » ne fait qu'augmenter ses pertes en moyenne.</p>
<h3>Les bonnes habitudes</h3>
<ul><li><b>Fixez votre budget avant de vous asseoir</b>, et n'emportez que cette somme.</li>
<li><b>Ne courez jamais après vos pertes.</b> Doubler les mises pour se refaire vite est le plus court chemin vers la catastrophe.</li>
<li><b>Fixez une limite de temps</b> et faites des pauses : la fatigue fait faire des erreurs.</li>
<li>Sans comptage, le blackjack est <b>un divertissement qui a un prix</b>. Avec la stratégie de base, ce prix est faible.</li></ul>
<div class="tip warn"><b>Si le jeu cesse d'être un plaisir,</b> parlez-en. Des services d'aide gratuits et confidentiels existent — par exemple Joueurs Info Service en France, GamCare / BeGambleAware au Royaume-Uni ou 1-800-GAMBLER aux États-Unis.</div>
<div class="tip rec"><b>À retenir</b><ul><li>Aucun système de mise ne bat l'avantage du casino.</li><li>Les erreurs des autres joueurs ne vous coûtent rien en moyenne.</li><li>Un budget fixe, pas de course aux pertes, des pauses régulières.</li></ul></div>` },

{ id: 'etiquette', t: 'Le savoir-vivre à table', s: 'Avoir l\'air d\'un habitué', b: `
<p class="lead">Quelques règles simples vous donnent l'air d'un habitué et évitent les malentendus avec le croupier.</p>
<h3>Les gestes</h3>
<p>Au casino, vos paroles ne comptent pas : les caméras enregistrent vos gestes. Dans un jeu au sabot, les cartes sont distribuées face visible et vous ne devez pas les toucher :</p>
<ul><li><b>Tirer</b> : tapotez le tapis du doigt, ou grattez-le vers vous.</li>
<li><b>Rester</b> : faites un geste de la main à plat au-dessus de vos cartes.</li>
<li><b>Doubler</b> : posez une deuxième mise <b>à côté</b> de la première (jamais dessus) et montrez un doigt.</li>
<li><b>Séparer</b> : posez une deuxième mise à côté de la première et faites un V avec deux doigts.</li>
<li><b>Abandonner</b> : dites « abandon » et tracez un trait du doigt derrière votre mise.</li></ul>
<h3>Jetons et argent</h3>
<ul><li>Pour acheter des jetons, posez vos billets sur le tapis <b>entre deux donnes</b>. Le croupier ne peut pas les prendre dans votre main.</li>
<li>Ne touchez jamais votre mise une fois les cartes distribuées.</li><li>Empilez vos jetons avec la plus grosse valeur en bas.</li><li>En partant, demandez à « changer en gros » : le croupier échange vos petits jetons contre de plus gros.</li></ul>
<h3>Le pourboire</h3>
<p>L'usage est de placer une petite mise pour le croupier, devant la vôtre. Si vous gagnez, il gagne aussi. Ce n'est pas obligatoire, mais c'est apprécié.</p>
<h3>Les bonnes manières</h3>
<ul><li>Ne commentez pas les décisions des autres joueurs.</li><li>Jouez à un rythme régulier : sachez votre décision avant votre tour.</li><li>N'utilisez pas votre téléphone à la table — dans beaucoup de casinos, c'est interdit pendant le jeu.</li></ul>
<div class="tip"><b>Dans ce jeu</b>, les gestes suivent la même logique : toucher = tirer, glisser sur le côté = rester, glisser vers le haut = doubler, glisser vers le bas = séparer, appui long = abandonner.</div>` },

{ id: 'books', t: 'Pour aller plus loin', s: 'Les classiques', b: `
<p class="lead">Pour aller plus loin, voici les livres de référence du jeu (en anglais).</p>
<ul><li><b>Edward O. Thorp — Beat the Dealer</b> (1962). Le livre qui a prouvé que le blackjack pouvait être battu et lancé le comptage des cartes.</li>
<li><b>Stanford Wong — Professional Blackjack.</b> La référence classique du Hi-Lo, avec des tables d'index complètes. L'origine du « wonging ».</li>
<li><b>Don Schlesinger — Blackjack Attack.</b> La source des Illustrious 18, et l'ouvrage le plus poussé sur les mises, la bankroll et le risque.</li>
<li><b>Arnold Snyder — Blackbelt in Blackjack.</b> Comptage pratique, jeu en équipe et suivi du mélange, très lisible.</li>
<li><b>Peter Griffin — The Theory of Blackjack.</b> Les mathématiques derrière tout cela, pour les curieux.</li></ul>
<h3>Votre parcours à partir d'ici</h3>
<ol><li>Connaître par cœur les mains dures (exercice de stratégie jusqu'à 95 % de réussite).</li><li>Ajouter les mains souples et les paires.</li><li>Jouer à la table avec le coach jusqu'à ce que les erreurs deviennent rares.</li><li>Apprendre le Hi-Lo avec l'exercice de comptage, puis le true count.</li><li>Ajouter les principaux index.</li></ol>` }
];
