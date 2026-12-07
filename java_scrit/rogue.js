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
    stairs
} from "./state.js";

import {
    generateRooms,
    canMove,
    placeStairs
} from "./map.js";

import { addMessage } from "./journal.js";
import { drawCanvas } from "./affichage.js";

import { getPlayerSymbol } from "./personnages.js";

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


// ========================================
// UTILISER LES POTIONS
// ========================================
function usePotion() {
    if (gameOver) {
    return;
}
    // Vérifier si le joueur possède une potion
    if (player.potions <= 0) {
        addMessage("Vous n'avez aucune potion !", "warning");
        return;
    }
    // Vérifier si le joueur a déjà tous ses PV
    if (player.hp === player.maxHp) {
        addMessage("Vos PV sont déjà au maximum !", "warning");
        return;
    }
    // Consommer une potion
    player.potions--;
    // Récupérer 3 PV
    player.hp = player.hp + 3;
    // Empêcher de dépasser les PV maximums
    if (player.hp > player.maxHp) {
        player.hp = player.maxHp;
    }
    addMessage("Vous utilisez une potion de soin !", "success");
    addMessage("Vous récupérez des PV : " + player.hp + " / " + player.maxHp, "info");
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
    if (player.x === stairs.x && player.y ===stairs.y) {
        setFloor(floor + 1);
        addMessage("Vous descendez à l'etage " + floor + " !", "success");
        startFloor();
        
    }
}
// ========================================
// CONTROLES
// ========================================
document.addEventListener("keydown", function(event) {
    if (
        event.key === "ArrowUp" ||
        event.key === "w"
    ) {
        movePlayer(0, -1, drawMap);
    }
    else if (
        event.key === "ArrowDown" ||
        event.key === "s"
    ) {
        movePlayer(0, 1, drawMap);
    }
    else if (
        event.key === "ArrowLeft" ||
        event.key === "a"
    ) {
        movePlayer(-1, 0, drawMap);
    }
    else if (
        event.key === "ArrowRight" ||
        event.key === "d"
    ) {
        movePlayer(1, 0, drawMap);
    }
    else if (event.key.toLowerCase() === "h"){
        usePotion();
    }
    else if (event.key.toLowerCase() === "r" && gameOver){
        player.hp = player.maxHp;
        player.gold = 0;
        player.potions = 0;
        setFloor(1);
        setGameOver(false);
        addMessage("Nouvelle partie !", "info");
        startFloor();
    }

    //=== Vérifier si le joueur est sur l'escalier ====//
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
startFloor();