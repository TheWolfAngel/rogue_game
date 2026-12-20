import {
    mapWidth,
    mapHeight,
    map,
    player,
    gameOver,
    enemies,
    potions,
    setGameOver,
    floor,
    setFloor,
    stairs,   
    player2,
    duo,
    setDuo,
    getAlivePlayers,
    getName
} from "./state.js";

import {
    generateRooms,
    canMove,
    placeStairs
} from "./map.js";

import { addMessage } from "./journal.js";
import { drawCanvas } from "./affichage.js";

import { getPlayerSymbol } from "./personnages.js";

import "./sons.js";
import "./mobile.js";

import {
    placePlayer,
    movePlayer
} from "./player.js";

import {
    placePotions,
    isPotionAt,
    collectPotion
} from "./items.js";

import {
    placeEnemies,
    isEnemyAt,
    enemyTurn
} from "./enemies.js";

// brouillard de guerre
import {
    initFog,
    isVisible,
    isExplored
} from "./fog.js";

// Boutique 
import { installerBoutique } from "./boutique.js";


// ========================================
// UTILISER LES POTIONS
// ========================================
function usePotion(p) {
    // Rien si la partie est finie ou si ce joueur est KO
    if (gameOver || p.hp <= 0) {
        return;
    }
    // Vérifier si le joueur possède une potion
    if (p.potions <= 0) {
        addMessage(getName(p) + " n'a aucune potion !", "warning");
        return;
    }
    // Vérifier si le joueur a déjà tous ses PV
    if (p.hp === p.maxHp) {
        addMessage("Les PV de " + getName(p) + " sont déjà au maximum !", "warning");
        return;
    }
    // Consommer une potion
    p.potions--;
    // Récupérer 3 PV
    p.hp = p.hp + 3;
    // Empêcher de dépasser les PV maximums
    if (p.hp > p.maxHp) {
        p.hp = p.maxHp;
    }
    addMessage(getName(p) + " utilise une potion de soin !", "success");
    addMessage("PV : " + p.hp + " / " + p.maxHp, "info");
    enemyTurn(drawMap);
}

// ========================================
// AFFICHER LA CARTE
// ========================================
function drawMap() {
    const game = document.getElementById("game");
    game.innerHTML = "";
    for (let y = 0; y < mapHeight; y++) {
        const row =
            document.createElement("div");
        row.classList.add("row");
        for (let x = 0; x < mapWidth; x++) {
            const cell =
                document.createElement("div");
            cell.classList.add("cell");
        
            // ========================================
            // BROUILLARD DE GUERRE
            // ========================================

            // Case jamais explorée
            if (!isExplored(x, y)) {
                cell.classList.add("unexplored");
                row.appendChild(cell);
                continue;
            }

            // Case déjà explorée mais non visible
            if (!isVisible(x, y)) {
                cell.classList.add("explored");

                // Afficher uniquement le terrain
                if (map[y][x] === "#") {
                    cell.textContent = "#";
                    cell.classList.add("wall");
                } else {
                    cell.textContent = ".";
                    cell.classList.add("floor");
                }

                row.appendChild(cell);
                continue;
            }

            // JOUEUR
            if (
                x === player.x &&
                y === player.y
            ) {
               cell.textContent = getPlayerSymbol();
                cell.classList.add("player");
            }
            // ENNEMI
            else if (isEnemyAt(x, y)){
                cell.textContent = "E";
                cell.classList.add("enemy");
            }
            //Escalier

            else if (x === stairs.x && y === stairs.y){
                cell.textContent = ">";
                cell.classList.add("stairs");
            
            }
            // POTION
            else if (isPotionAt(x, y)){
                cell.textContent="!";
                cell.classList.add("potion");
            }
            // MUR
            else if (map[y][x] === "#") {
                cell.textContent = "#";
                cell.classList.add("wall");
            }
            // SOL
            else {
                cell.textContent = ".";
                cell.classList.add("floor");
            }
            row.appendChild(cell);
        }
        game.appendChild(row);
    }
    if (gameOver) {
    const gameOverMessage = document.createElement("h2");
    gameOverMessage.textContent = "VOUS ÊTES MORT";
    gameOverMessage.classList.add("game-over");
    game.appendChild(gameOverMessage);

    const restartMessage = document.createElement("p");
    restartMessage.textContent = "Appuyer sur R pour rejouer";
    restartMessage.classList.add("game-over");
    game.appendChild(restartMessage);
}
    document.getElementById("stats").textContent =
    "Etage : " + floor +
    "| PV : " + player.hp + " / " + player.maxHp +
    " | Or : " + player.gold +
    "| Potions: " + player.potions;
    drawCanvas();
}
//===== Prendre l'escalier ====/

function checkStairs(){
    for (let p of getAlivePlayers()) {
        if (p.x === stairs.x && p.y === stairs.y) {
            setFloor(floor + 1);
            addMessage("Vous descendez à l'etage " + floor + " !", "success");
            reviveDeadPlayer(player);
            reviveDeadPlayer(player2);
            startFloor();
            return;
        }
    }
}

//===== Ramener un joueur KO (mode duo) =====//
function reviveDeadPlayer(p) {
    if (duo && p.hp <= 0) {
        p.hp = Math.ceil(p.maxHp / 2);
        addMessage(getName(p) + " revient avec " + p.hp + " PV !", "success");
    }
}

//===== Remettre un joueur à zéro =====//
function resetPlayer(p) {
    p.hp = p.maxHp;
    p.gold = 0;
    p.potions = 0;
}
// ========================================
// CONTROLES
// ========================================
document.addEventListener("keydown", function(event) {
    const key = event.key.toLowerCase();

    // ===== JOUEUR 1 : flèches (+ WASD en solo) =====
    if (event.key === "ArrowUp" || (!duo && key === "w")) {
        movePlayer(player, 0, -1, drawMap);
    }
    else if (event.key === "ArrowDown" || (!duo && key === "s")) {
        movePlayer(player, 0, 1, drawMap);
    }
    else if (event.key === "ArrowLeft" || (!duo && key === "a")) {
        movePlayer(player, -1, 0, drawMap);
    }
    else if (event.key === "ArrowRight" || (!duo && key === "d")) {
        movePlayer(player, 1, 0, drawMap);
    }
    else if (key === "h" || (duo && event.key === "Enter")) {
        usePotion(player);
    }

    // ===== JOUEUR 2 : ZQSD + E (seulement en duo) =====
    else if (duo && key === "z") {
        movePlayer(player2, 0, -1, drawMap);
    }
    else if (duo && key === "s") {
        movePlayer(player2, 0, 1, drawMap);
    }
    else if (duo && key === "q") {
        movePlayer(player2, -1, 0, drawMap);
    }
    else if (duo && key === "d") {
        movePlayer(player2, 1, 0, drawMap);
    }
    else if (duo && key === "e") {
        usePotion(player2);
    }

    // ===== REJOUER =====
    else if (key === "r" && gameOver) {
        resetPlayer(player);
        resetPlayer(player2);
        setFloor(1);
        setGameOver(false);
        addMessage("Nouvelle partie !", "info");
        startFloor();
    }

    //=== Vérifier si un joueur est sur l'escalier ====//
    checkStairs();
});
//======= Créer un etage =======//

function startFloor(){
    //Enlever les potions de l'etage precedent
    potions.length = 0;

    let rooms = generateRooms();
    placePlayer(rooms);
    placeEnemies(rooms);
    placePotions(rooms);
    placeStairs(rooms);

    //Brouillard remis à zero 
    initFog();
    drawMap();
}
// ========================================
// DEMARRER LE JEU
// ========================================
// Lire le mode choisi sur la page de sélection
let mode = null;
try {
    mode = localStorage.getItem("modeJeu");
} catch (erreur) {
    mode = null;
}
setDuo(mode === "duo");
if (duo) {
    addMessage("Mode duo ! J1 : flèches + Entrée. J2 : ZQSD + E.", "info");
}
startFloor();
installerBoutique(drawMap);