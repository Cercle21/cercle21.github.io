# Cercle 21 – Blackjack Academy

Table de blackjack rétro, en plein écran et jouable aux gestes, installable comme une application (PWA).

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | La vitrine (présentation, installation, partage) — redirige l'appli installée et les liens d'invitation vers le jeu |
| `play.html` | Le jeu complet (cartes, jetons, sons, règles) |
| `img/` | Captures d'écran (vitrine + manifest) et image de partage `og.jpg` |
| `fond.jpg` | Fond de la page d'accueil |
| `manifest.webmanifest` | Nom, icônes, plein écran, orientation portrait |
| `sw.js` | Service worker : met tout en cache pour jouer hors ligne |
| `icon-*.png`, `apple-touch-icon.png` | Icônes de l'application |
| `fonts/` | Polices locales (Inter, Libre Baskerville, Old Standard TT, licence SIL OFL) |
| `vendor/three-bj.min.js` | Moteur 3D three.js (licence MIT, `vendor/LICENSE-three.txt`) pour le sabot et les cartes en vol ; si WebGL est indisponible, le jeu repasse en rendu 2D |
| `.nojekyll` | Indique à GitHub Pages de servir les fichiers tels quels |

## Mettre en ligne avec GitHub Pages

1. Dans le dépôt : **Settings → Pages**.
2. Source : **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
3. Après une minute, le jeu est en ligne à l'adresse `https://<ton-identifiant>.github.io/<nom-du-depot>/`.

Sur Android, ouvre cette adresse dans Chrome puis menu **⋮ → Installer l'application**.

## Créer l'application Android avec PWABuilder

1. Va sur https://www.pwabuilder.com et colle l'adresse GitHub Pages.
2. **Package for stores → Android → Generate package**, puis télécharge le paquet.
3. Le paquet contient le fichier `.aab` pour le Play Store et un fichier `assetlinks.json`.
   Crée un dossier `.well-known` à la racine du site et dépose-y `assetlinks.json`
   (l'application s'ouvre alors en plein écran, sans barre d'adresse).

   Attention : sur un site de projet (`<ton-identifiant>.github.io/<nom-du-depot>/`), le fichier doit être
   servi à la racine du domaine (`<ton-identifiant>.github.io/.well-known/assetlinks.json`).
   Le plus simple est de publier le jeu dans un dépôt nommé `<ton-identifiant>.github.io`, ou d'utiliser un nom de domaine à toi.

## Mettre à jour le jeu

Remplace `play.html` (ou `index.html` pour la vitrine), puis change le nom du cache dans `sw.js` (`blackjack-v1` → `blackjack-v2`)
pour que les appareils déjà installés récupèrent la nouvelle version.

## Blackjack Academy

`academy.js` (chargé à la demande depuis l'écran titre) contient le cours complet (18 leçons), les tableaux de stratégie, les exercices (stratégie, comptage, true count, index) et le mode coach. Le moteur de stratégie `bsMove` est dans `play.html` et sert à la fois au conseil, au coach, aux tableaux et aux exercices.

## Multijoueur (table partagée)

`multi.js` (chargé à la demande) : salon, invitation WhatsApp, et moteur de table. L'appli de l'hôte joue le rôle du croupier et écrit tout l'état de la table dans Firebase (`rooms/CODE/state`) ; les autres joueurs n'envoient que leurs décisions (`rooms/CODE/act/UID`). Si l'hôte part, un autre joueur reprend la main automatiquement.

Mise en service (une seule fois) :
1. Créer un projet sur https://console.firebase.google.com (offre gratuite Spark).
2. Build → Authentication → Sign-in method → activer **Anonymous**.
3. Build → Realtime Database → Créer (région europe-west1), puis onglet Règles : coller `database.rules.json` et publier.
4. Paramètres du projet → Vos applications → ajouter une appli **Web** ; copier l'objet `firebaseConfig` dans `firebase-config.js` (`window.FB_CONFIG = {...}`).

Test local sans Firebase : ouvrir le jeu avec `?fakedb` dans l'URL (plusieurs onglets du même navigateur jouent ensemble).
