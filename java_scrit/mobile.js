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
    if (window.innerWidth > 800) {
        return;
    }

    const zone = document.getElementById("game");
    const joueur = document.querySelector(".player");

    if (zone === null || joueur === null) {
        return;
    }

    const x = joueur.offsetLeft;
    const y = joueur.offsetTop;
    const marge = joueur.offsetWidth;

    // Déplacement horizontal de la caméra
    if (x < zone.scrollLeft + marge) {
        zone.scrollLeft = x - marge;
    }
    else if (x + joueur.offsetWidth > zone.scrollLeft + zone.clientWidth - marge) {
        zone.scrollLeft = x + joueur.offsetWidth - zone.clientWidth + marge;
    }

    // Déplacement vertical de la caméra
    if (y < zone.scrollTop + marge) {
        zone.scrollTop = y - marge;
    }
    else if (y + joueur.offsetHeight > zone.scrollTop + zone.clientHeight - marge) {
        zone.scrollTop = y + joueur.offsetHeight - zone.clientHeight + marge;
    }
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