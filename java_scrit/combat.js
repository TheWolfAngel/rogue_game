import {
    player,
    player2,
    duo,
    enemies,
    gameOver,
    setGameOver,
    getAlivePlayers,
    getName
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
    // En duo, le score est l'or des deux joueurs ensemble
    let score = player.gold;
    if (duo) {
        score = player.gold + player2.gold;
    }
    saveScore(nom, score);
    montrerScores();
}

// ========================================
// INFLIGER DES DEGATS AU JOUEUR
// ========================================
export function damagePlayer(p, damage, drawMap) {
    p.hp = p.hp - damage;
    addMessage(
        getName(p) + " subit " + damage + " dégât(s) !",
        "combat"
    );
    addMessage(
        "PV restants : " + p.hp + " / " + p.maxHp,
        "warning"
    );
    // Vérifier si le joueur est mort
    if (p.hp <= 0) {
        p.hp = 0;
        // Plus personne en vie : fin de la partie
        if (getAlivePlayers().length === 0) {
            setGameOver(true);
            jouerMort();
            addMessage("Tout le monde est mort !", "combat");
            addMessage("Fin de la partie.", "combat");
        }
        // L'autre joueur est encore en vie
        else {
            addMessage(getName(p) + " est KO ! Prenez l'escalier pour le ramener.", "combat");
        }
    }
    drawMap();
    // On attend un peu pour que l'écran de mort s'affiche avant la question
    if (gameOver) {
        setTimeout(enregistrerScore, 300);
    }
}

// ========================================
//  ATTAQUER LES ENNEMIS
// ========================================
export function attackEnemy(p, enemyIndex, drawMap) {
    let enemy = enemies[enemyIndex];
    // infliger degat
    enemy.hp = enemy.hp - 1;
    compterAttaque();
    jouerAttaque();
    // verifier si mort
    if (enemy.hp <= 0) {
        compterEnnemi();
        p.gold = p.gold + enemy.gold;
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