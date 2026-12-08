// ========================================
// PERSONNAGE CHOISI
// ========================================

// Symbole affiché dans le jeu pour chaque personnage.
// Les id sont les mêmes que dans la page selection_personnage.html
const symboles = {
    chevalier: "🛡️",
    magicienne: "🔮",
    archer: "🏹",
    robot: "🤖"
};

// Retourne le symbole du personnage choisi.
// Si aucun personnage n'a été choisi, on garde le "@" du jeu.
export function getPlayerSymbol() {
    let id = null;

    try {
        id = localStorage.getItem("personnageChoisi");
    } catch (erreur) {
        id = null;
    }

    if (symboles[id] !== undefined) {
        return symboles[id];
    }
    return "@";
}


// Retourne le symbole du joueur 2 (mode duo).
// S'il n'a rien choisi, on garde l'elfe.
export function getPlayer2Symbol() {
    let id = null;

    try {
        id = localStorage.getItem("personnageJoueur2");
    } catch (erreur) {
        id = null;
    }

    if (symboles[id] !== undefined) {
        return symboles[id];
    }
    return "🧝";
}
