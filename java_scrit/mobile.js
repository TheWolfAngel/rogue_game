// ========================================
// VERSION MOBILE
// ========================================

// Simule l'appui sur une touche du clavier
function appuyerTouche(touche) {
    const evenement = new KeyboardEvent("keydown", { key: touche });
    document.dispatchEvent(evenement);
}

// Crée un bouton qui appuie sur une touche
function creerBouton(texte, touche) {
    const bouton = document.createElement("button");
    bouton.textContent = texte;
    bouton.onclick = function () {
        appuyerTouche(touche);
    };
    return bouton;
}

// Crée les 6 boutons : potion, haut, son, gauche, bas, droite
function creerBoutonsTactiles() {
    const conteneur = document.createElement("div");
    conteneur.id = "boutons-tactiles";

    conteneur.appendChild(creerBouton("🧪", "h"));
    conteneur.appendChild(creerBouton("▲", "ArrowUp"));
    conteneur.appendChild(creerBouton("🔊", "m"));
    conteneur.appendChild(creerBouton("◀", "ArrowLeft"));
    conteneur.appendChild(creerBouton("▼", "ArrowDown"));
    conteneur.appendChild(creerBouton("▶", "ArrowRight"));

    document.body.appendChild(conteneur);
}

// Fait défiler la carte pour garder le joueur au centre
function suivreJoueur() {
    const zone = document.getElementById("game-area");
    const joueur = document.querySelector(".player");
    if (zone === null || joueur === null) {
        return;
    }
    zone.scrollLeft = joueur.offsetLeft - zone.clientWidth / 2;
    zone.scrollTop = joueur.offsetTop - zone.clientHeight / 2;
}

// Chaque fois que la carte est redessinée, on suit le joueur
function surveillerCarte() {
    const carte = document.getElementById("game");
    if (carte === null) {
        return;
    }
    const observateur = new MutationObserver(suivreJoueur);
    observateur.observe(carte, { childList: true });
}

creerBoutonsTactiles();
surveillerCarte();
suivreJoueur();