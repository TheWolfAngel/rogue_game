import{
    player,
    player2,
    gameOver,
    isPlayerAt
} from "./state.js";
import { canMove } from "./map.js";
import{
    getEnemyAt,
    enemyTurn
} from "./enemies.js";
import{ attackEnemy} from "./combat.js";
import{ collectPotion} from "./items.js";
import { updateFog } from "./fog.js"; 


// ========================================
// PLACER LE JOUEUR
// ========================================
export function placePlayer(rooms) {
    let firstRoom = rooms[0];
    player.x =
        Math.floor(
            firstRoom.x +
            firstRoom.width / 2
        );
    player.y =
        Math.floor(
            firstRoom.y +
            firstRoom.height / 2
        );
        // Le joueur 2 apparaît juste à droite du joueur 1
    player2.x = player.x + 1;
    player2.y = player.y;
}

// ========================================
// DEPLACER LE JOUEUR
// ========================================
export function movePlayer(p, dx, dy, drawMap) {
    // Rien si la partie est finie ou si ce joueur est KO
    if (gameOver || p.hp <= 0) {
        return;
    }
    let newX = p.x + dx;
    let newY = p.y + dy;
    // Vérifier s'il y a un ennemi devant
    let enemyIndex = getEnemyAt(newX, newY);
    if (enemyIndex !== -1) {
        attackEnemy(p, enemyIndex, drawMap);
        enemyTurn(drawMap);
        return;
    }
    // On ne peut pas marcher sur l'autre joueur
    if (isPlayerAt(newX, newY)) {
        return;
    }
    // Vérifier si on peut avancer
    if (canMove(newX, newY)) {
        p.x = newX;
        p.y = newY;
        // Actualiser le brouillard après le déplacement
        updateFog();
        collectPotion(p, newX, newY);
        enemyTurn(drawMap);
    }
}

