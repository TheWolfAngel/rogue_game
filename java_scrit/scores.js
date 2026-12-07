// ========================================
// MEILLEURS SCORES
// ========================================

const CLE = "meilleursScores2";
const NB_SCORES = 5;

// ========================================
// STATISTIQUES DE LA PARTIE EN COURS
// ========================================
const stats = {
    attaques: 0,
    ennemisVaincus: 0,
    potions: 0
};

export function compterAttaque() {
    stats.attaques = stats.attaques + 1;
}

export function compterEnnemi() {
    stats.ennemisVaincus = stats.ennemisVaincus + 1;
}

export function compterPotion() {
    stats.potions = stats.potions + 1;
    console.log("Potions ramassées :", stats.potions);
}
/*export function compterPotion() {
    stats.potions = stats.potions + 1;
}*/

// ========================================
// LIRE LES SCORES SAUVEGARDES
// ========================================
export function getScores() {
    try {
        const texte = localStorage.getItem(CLE);
        if (texte === null) {
            return [];
        }
        const scores = JSON.parse(texte);
        if (Array.isArray(scores)) {
            return scores;
        }
        return [];
    } catch (erreur) {
        return [];
    }
}

// ========================================
// AJOUTER UN SCORE
// ========================================
export function saveScore(nom, or) {
    const scores = getScores();
    scores.push({
        nom: nom,
        or: or,
        ennemis: stats.ennemisVaincus,
        potions: stats.potions,
        attaques: stats.attaques
    });
    scores.sort(function (a, b) {
        return b.or - a.or;
    });
    const meilleurs = scores.slice(0, NB_SCORES);

    try {
        localStorage.setItem(CLE, JSON.stringify(meilleurs));
    } catch (erreur) {
        // Si le stockage est bloqué, le score n'est pas gardé
    }
}

// ========================================
// AFFICHER LE TABLEAU
// ========================================
export function afficherScores(idConteneur) {
    const conteneur = document.getElementById(idConteneur);
    if (conteneur === null) {
        return;
    }

    conteneur.classList.add("scores-cadre");

    const scores = getScores();
    conteneur.innerHTML = "";

    const titre = document.createElement("h2");
    titre.textContent = "Meilleurs scores";
    conteneur.appendChild(titre);

    if (scores.length === 0) {
        const vide = document.createElement("p");
        vide.textContent = "Aucun score pour l'instant.";
        conteneur.appendChild(vide);
        return;
    }

    const tableau = document.createElement("table");

    // Ligne des titres de colonnes
    const enTetes = ["#", "Nom", "Or", "Ennemis", "Potions", "Attaques"];
    const ligneTitres = document.createElement("tr");
    for (let i = 0; i < enTetes.length; i++) {
        const cellule = document.createElement("th");
        cellule.textContent = enTetes[i];
        ligneTitres.appendChild(cellule);
    }
    tableau.appendChild(ligneTitres);

    // Une ligne par partie, avec une médaille pour le top 3
    const medailles = ["🥇", "🥈", "🥉"];
    for (let i = 0; i < scores.length; i++) {
        const s = scores[i];
        let rang = i + 1;
        if (i < 3) {
            rang = medailles[i];
        }
        const valeurs = [rang, s.nom, s.or, s.ennemis, s.potions, s.attaques];
        const ligne = document.createElement("tr");
        for (let j = 0; j < valeurs.length; j++) {
            const cellule = document.createElement("td");
            cellule.textContent = valeurs[j];
            ligne.appendChild(cellule);
        }
        tableau.appendChild(ligne);
    }
    conteneur.appendChild(tableau);
}

// ========================================
// FENETRE DES SCORES (avec bouton OK)
// ========================================
export function montrerScores() {
    // Si la fenêtre est déjà ouverte, on n'en ouvre pas une deuxième
    if (document.getElementById("scores") !== null) {
        return;
    }

    const zone = document.createElement("div");
    zone.id = "scores";
    zone.classList.add("scores-fenetre");
    document.body.appendChild(zone);

    afficherScores("scores");

    const boutonOk = document.createElement("button");
    boutonOk.textContent = "OK";
    boutonOk.classList.add("scores-ok");
    boutonOk.onclick = function () {
        zone.remove();
    };
    zone.appendChild(boutonOk);
}

// ========================================
// BOUTON "SCORES" TOUJOURS VISIBLE
// ========================================
function creerBoutonScores() {
    const bouton = document.createElement("button");
    bouton.textContent = "🏆 Scores";
    bouton.classList.add("scores-bouton");
    bouton.onclick = function () {
        bouton.blur();
        montrerScores();
    };
    document.body.appendChild(bouton);
}

creerBoutonScores();