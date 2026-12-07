import {
    player,
    enemies,
    setGameOver
} from "./state.js";
import { addMessage } from "./journal.js";
import { jouerAttaque, jouerMort } from "./sons.js";
import { saveScore, afficherScores, compterAttaque, compterEnnemi } from "./scores.js";

let scoreEnregistre = false;

// ========================================
// AFFICHER LE TABLEAU DES SCORES
// ========================================
function montrerScores() {
    const zone = document.createElement("div");
    zone.id = "scores";
   zone.classList.add("scores-fenetre");
    document.body.appendChild(zone);

    afficherScores("scores");

    const boutonOk = document.createElement("button");
    boutonOk.textContent = "OK";
    boutonOk.style.marginTop = "12px";
    boutonOk.style.padding = "6px 24px";
    boutonOk.onclick = function () {
        zone.remove();
    };
    zone.appendChild(boutonOk);
}

// ========================================
// ENREGISTRER LE SCORE
// ========================================
function enregistrerScore() {
    if (scoreEnregistre) {
        return;
    }
    scoreEnregistre = true;
    let nom = prompt("Partie terminée ! Entre ton nom :");
    if (nom === null || nom === "") {
        nom = "Joueur";
    }
    saveScore(nom, player.gold);
    montrerScores();
}

// ========================================
// INFLIGER DES DEGATS AU JOUEUR
// ========================================
export function damagePlayer(damage, drawMap) {
    player.hp = player.hp - damage;
    addMessage(
        "Vous subissez " + damage + " dégât(s) !",
        "combat"
    );
    addMessage(
        "PV restants : " + player.hp + " / " + player.maxHp,
        "warning"
    );
    // Vérifier si le joueur est mort
    if (player.hp <= 0) {
        player.hp = 0;
        setGameOver(true);
        jouerMort();
        addMessage("Vous êtes mort !", "combat");
        addMessage("Fin de la partie.", "combat");
    }
    drawMap();
    // On attend un peu pour que l'écran de mort s'affiche avant la question
    if (player.hp <= 0) {
        setTimeout(enregistrerScore, 300);
    }
}

// ========================================
//  ATTAQUER LES ENNEMIS
// ========================================
export function attackEnemy(enemyIndex, drawMap) {
    let enemy = enemies[enemyIndex];
    // infliger degat
    enemy.hp = enemy.hp - 1;
    compterAttaque();
    jouerAttaque();
    // verifier si mort
    if (enemy.hp <= 0) {
        compterEnnemi();
        player.gold = player.gold + enemy.gold;
        enemies.splice(enemyIndex, 1);
        addMessage("Gobelin vaincu !", "success");
        addMessage("Vous obtenez 10 pièces d'or.", "success");
    }
    else {
        addMessage(
            "L'ennemi subit des dégâts. PV restants : " + enemy.hp,
            "combat"
        );
    }
    drawMap();
}