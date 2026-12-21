# Rogue Game

Rogue Game est un jeu de donjon développé dans le cadre du cours **8WEB101** à l’UQAC. En solo ou à deux sur le même clavier, explorez le donjon, combattez les ennemis et cherchez l’escalier pour atteindre l’étage suivant.

## Jouer

1. Ouvrez [Rogue Game sur GitHub Pages](https://thewolfangel.github.io/rogue_game/).
2. Créez un compte ou connectez-vous.
3. Choisissez votre mode de jeu et votre personnage, puis lancez la partie.

## Commandes

| Mode | Déplacement | Utiliser une potion |
| --- | --- | --- |
| Solo | Flèches ou W, A, S, D | H |
| Duo, joueur 1 | Flèches | H ou Entrée |
| Duo, joueur 2 | W, A, S, D | E |

Déplacez-vous vers la case d’un ennemi pour l’attaquer. En fin de partie, appuyez sur **R** pour recommencer.

## Fonctionnalités
- **Choix du personnage.** Avant d’entrer dans le donjon, le joueur choisit son personnage parmi quatre options : le chevalier, la magicienne, l’archer et le robot. Le personnage choisi apparaît ensuite dans le donjon.
- **Exploration.** Le brouillard de guerre dévoile les zones du donjon au fil des déplacements. La mini-carte aide à se repérer.
- **Combat et soins.** Les combats peuvent coûter des points de vie (PV). Ramasser une potion l’ajoute à l’inventaire. L’utiliser rend jusqu’à **3 PV**, selon les PV manquants.
- **Boutique.** Un ennemi vaincu rapporte **10 pièces d’or**. Dans le panneau **Boutique du donjon**, une potion coûte **30 pièces** et rejoint le même inventaire que les potions trouvées. Un message s’affiche si le solde est insuffisant.
- **Suivi de la partie.** Le panneau de jeu affiche l’étage, les PV, l’or et les potions. Le journal résume les événements. Un bouton permet de consulter les scores.

## Règle du jeu 


## Technologies

|| Rôle | Technologies |
| --- | --- |
| Structure des pages d’accueil, de sélection du personnage et de jeu | HTML |
| Présentation et adaptation des interfaces aux écrans mobiles | CSS |
| Interactions et logique du jeu côté navigateur | JavaScript |
| Affichage du donjon et de la mini-carte | API Canvas 2D |
| Création et mise à jour des éléments de l’interface, dont la boutique et le journal | API DOM |
| Stockage des choix de personnage et des meilleurs scores dans le navigateur | Web Storage (`localStorage`) |
| Lecture de la musique et des bruitages | Audio HTML (`Audio()`) |
| Inscription, connexion et gestion de la session | Supabase Authentication |
| Communication avec Supabase | Bibliothèque `@supabase/supabase-js` |
| Publication du jeu en ligne | GitHub Pages |

**Technologie explorée pour ce projet.** Canvas 2D donne accès à une surface de dessin dans le navigateur. Le module `affichage.js` obtient un contexte de dessin avec `getContext("2d")` pour le donjon et un autre pour la mini-carte.

## Organisation du code

```text
rogue_game/
│
├── index.html                       Accueil, inscription et connexion
├── selection_personnage.html         Choix du personnage et du mode de jeu
├── rogue_ouverture.html              Écran du donjon, mini-carte et journal
│
├── css/                             Feuilles de style
│   ├── accueil.css                  Styles de l’accueil et des formulaires
│   ├── apparence.css                Styles du donjon, du journal et de la boutique
│   ├── mobile.css                   Adaptation de l’interface de jeu sur mobile
│   └── scores.css                   Styles de l’affichage des scores
│
├── github/
├── html/
│
├── images/                          Ressources visuelles
│   ├── apercu-donjon.png              Aperçu du jeu sur la page d’accueil
│   └── qr_rogue_public.png            Code QR vers le jeu publié
│
├── java_scrit/                      Modules JavaScript
│   ├── affichage.js                  Rendu du donjon et de la mini-carte avec Canvas 2D
│   ├── auth.js                       Inscription et connexion
│   ├── boutique.js                   Achat de potions avec l’or du joueur
│   ├── combat.js                     Logique des combats
│   ├── enemies.js                    Placement et comportement des ennemis
│   ├── fog.js                        Brouillard de guerre et visibilité des cases
│   ├── items.js                      Placement et ramassage des potions
│   ├── journal.js                    Affichage des messages de la partie
│   ├── map.js                        Génération du donjon et placement de l’escalier
│   ├── mobile.js                     Commandes tactiles
│   ├── personnages.js                Choix du personnage et gestion de son symbole
│   ├── player.js                     Déplacement des joueurs
│   ├── protection.js                 Vérification de la session et déconnexion
│   ├── rogue.js                      Démarrage, commandes et changement d’étage
│   ├── scores.js                     Gestion et affichage des scores
│   ├── sons.js                       Musique et effets sonores
│   ├── state.js                      État de la partie et données des joueurs
│   └── supabase-config.js             Configuration du client Supabase
│
├── sons/                            Fichiers audio
│   ├── attaque.mp3                   Bruitage d’attaque
│   ├── mort.mp3                      Bruitage de mort
│   ├── Musique.mp3                   Musique de fond
│   └── potion.mp3                    Bruitage de potion
│
└── Readme.md                        Documentation du projet
```

## Contributions des membres
 Vincent :
 - Construction du jeu 
 - Combat er remcpenses
 - Pv et soin

 Axel:
 - Intégration de l'étage dans le donjon. 
 - Interface du donjon


Deborah Yassi:
- Intégration du choix de personnage 
- Intégration du son et de la version mobile -calcul du meilleur score.

Dolores Nyanse:
- Intégration de l’inscription et de la connexion avec Supabase et travail sur la page d’accueil.
- Mise en place du brouillard de guerre pendant l’exploration du donjon.
- Développement et mise en forme de la boutique. Elle vérifie le solde du joueur, retire 30 pièces lors   d’un achat réussi, ajoute une potion à son inventaire et actualise l’affichage.
- Préparation du questionnaire de test d’utilisabilité et evaluation des resultats.
- Rédaction du Readme. 







