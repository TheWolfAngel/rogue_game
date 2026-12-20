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

- **Exploration.** Le brouillard de guerre dévoile les zones du donjon au fil des déplacements. La mini-carte aide à se repérer.
- **Combat et soins.** Les combats peuvent coûter des points de vie (PV). Ramasser une potion l’ajoute à l’inventaire. L’utiliser rend jusqu’à **3 PV**, selon les PV manquants.
- **Boutique.** Un ennemi vaincu rapporte **10 pièces d’or**. Dans le panneau **Boutique du donjon**, une potion coûte **30 pièces** et rejoint le même inventaire que les potions trouvées. Un message s’affiche si le solde est insuffisant.
- **Suivi de la partie.** Le panneau de jeu affiche l’étage, les PV, l’or et les potions. Le journal résume les événements. Un bouton permet de consulter les scores.

## Règle du jeu 


## Technologies

| Technologie | Rôle |
| --- | --- |
| HTML, CSS et JavaScript | Pages, interface et logique du jeu |
| **Canvas 2D** | Dessin du donjon et de la mini-carte à l’aide de deux éléments `<canvas>` |
| Supabase JavaScript | Inscription, connexion et vérification de la session |
| GitHub Pages | Publication de la version jouable |

**Technologie explorée pour ce projet.** Canvas 2D donne accès à une surface de dessin dans le navigateur. Le module `affichage.js` obtient un contexte de dessin avec `getContext("2d")` pour le donjon et un autre pour la mini-carte.

## Organisation du code

| Fichier ou dossier | Rôle |
| --- | --- |
| `index.html` | Accueil, inscription et connexion |
| `selection_personnage.html` | Sélection avant la partie |
| `rogue_ouverture.html` | Écran de jeu, mini-carte et journal |
| `css/` | Styles de l’accueil, du jeu, des scores et de l’interface mobile |
| `java_scrit/rogue.js` | Démarrage de la partie, commandes et changement d’étage |
| `java_scrit/state.js` | État de la partie et des joueurs |
| `java_scrit/map.js`, `fog.js`, `affichage.js` | Carte, visibilité des cases et rendu |
| `java_scrit/player.js`, `enemies.js`, `items.js` | Déplacement, ennemis et potions |
| `java_scrit/boutique.js`, `journal.js` | Achat de potions et messages de jeu |
| `java_scrit/auth.js`, `protection.js`, `supabase-config.js` | Authentification, contrôle d’accès et configuration Supabase |
| `images/`, `sons/` | Ressources visuelles et sonores |

## Contributions des membres
 Vincent :

 Axel:


Deborah Yassi:


Dolores Nyanse:
- Intégration de l’inscription et de la connexion avec Supabase et travail sur la page d’accueil.
- Mise en place du brouillard de guerre pendant l’exploration du donjon.
- Développement et mise en forme de la boutique. Elle vérifie le solde du joueur, retire 30 pièces lors   d’un achat réussi, ajoute une potion à son inventaire et actualise l’affichage.
- Préparation du questionnaire de test d’utilisabilité et evaluation des resultats.
- Rédaction du Readme. 







