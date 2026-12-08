import { mapWidth, mapHeight, map, player, enemies, potions, stairs, floor, gameOver, player2, duo } from "./state.js";
import { getPlayerSymbol, getPlayer2Symbol } from "./personnages.js";
import { isVisible, isExplored } from "./fog.js";


//======= Taille d'une case en pixels =======//
const TILE = 20;

// =======Préparer le canvas =======//
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = mapWidth * TILE;
canvas.height = mapHeight * TILE;


// Préparer la minicarte (un 2e canvas, à côté du jeu)
const MINI = 4; // 1 case = 4 pixels
const minimap = document.getElementById("minimap");
const miniCtx = minimap.getContext("2d");
minimap.width = mapWidth * MINI;
minimap.height = mapHeight * MINI;

//======= Couleurs du donjon =======//
const COLORS = {
    void: "#0b0b10",      // roche (fond noir)
    floor: "#3a3f4b",     // sol
    floorLine: "#323641", // lignes du carrelage
    wallTop: "#7a6a8c",   // dessus du mur
    wallFront: "#43384f"  // face avant du mur (relief)
};

//======= Est-ce que la case est un mur ? (hors de la carte = mur) =======//
function isWall(x, y) {
    if (x < 0 || x >= mapWidth || y < 0 || y >= mapHeight) {
        return true;
    }
    return map[y][x] === "#";
}

//======= Est-ce que le mur touche du sol ? (sinon c'est de la roche) =======//
function isNearFloor(x, y) {
    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            if (!isWall(x + dx, y + dy)) {
                return true;
            }
        }
    }
    return false;
}

//======= Dessiner une case de sol =======//
function drawFloor(px, py) {
    ctx.fillStyle = COLORS.floor;
    ctx.fillRect(px, py, TILE, TILE);
    ctx.strokeStyle = COLORS.floorLine;
    ctx.strokeRect(px + 0.5, py + 0.5, TILE - 1, TILE - 1);
}

//======= Dessiner un mur avec du relief =======//
function drawWall(x, y, px, py) {
    ctx.fillStyle = COLORS.wallTop;
    ctx.fillRect(px, py, TILE, TILE);
    //======= S'il y a du sol en dessous, on voit la face avant du mur =======//
    if (!isWall(x, y + 1)) {
        ctx.fillStyle = COLORS.wallFront;
        ctx.fillRect(px, py + TILE / 2, TILE, TILE / 2);
    }
}
// Escalier : marches grises sur un fond foncé
function drawStairs(px, py) {
    ctx.fillStyle = "#15151c";
    ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
    ctx.fillStyle = "#b8b8c8";
    for (let i = 0; i < 4; i++) {
        ctx.fillRect(px + 3 + i * 3, py + 4 + i * 3, TILE - 6 - i * 3, 2);
    }
}

// Potion : une fiole rose avec un bouchon
function drawPotion(px, py) {
    ctx.fillStyle = "#ff6b9a";
    ctx.beginPath();
    ctx.arc(px + TILE / 2, py + TILE / 2 + 3, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e8d9c0";
    ctx.fillRect(px + TILE / 2 - 2, py + 3, 4, 6);
}

// Ennemi : une boule rouge avec deux yeux
function drawEnemy(px, py) {
    ctx.fillStyle = "#d8363b";
    ctx.beginPath();
    ctx.arc(px + TILE / 2, py + TILE / 2, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(px + 6, py + 7, 3, 3);
    ctx.fillRect(px + 11, py + 7, 3, 3);
}

// Joueur : un halo de lumière, puis le symbole du personnage
function drawPlayer(px, py, symbol, haloColor) {                       // ← CHANGÉ
    const centerX = px + TILE / 2;
    const centerY = py + TILE / 2;

    const halo = ctx.createRadialGradient(centerX, centerY, 2, centerX, centerY, TILE * 3);
    halo.addColorStop(0, "rgba(" + haloColor + ", 0.25)");             // ← CHANGÉ
    halo.addColorStop(1, "rgba(" + haloColor + ", 0)");                // ← CHANGÉ
    ctx.fillStyle = halo;
    ctx.fillRect(px - TILE * 3, py - TILE * 3, TILE * 7, TILE * 7);

    ctx.font = "16px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#4CAF50";
    ctx.fillText(symbol, centerX, centerY + 1);                        // ← CHANGÉ
}
//======= HUD : étage, PV, or, potions =======//
// p = le joueur, title = le texte en haut, top = position verticale du cadre
function drawHud(p, title, top) {
    // Le cadre
    ctx.fillStyle = "rgba(10, 10, 16, 0.8)";
    ctx.fillRect(8, top, 210, 62);
    ctx.strokeStyle = "#7a6a8c";
    ctx.strokeRect(8.5, top + 0.5, 209, 61);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    // Le titre (étage ou nom du joueur)
    ctx.font = "bold 13px monospace";
    ctx.fillStyle = "#b8b8c8";
    ctx.fillText(title, 16, top + 7);

    // La barre de PV : verte, puis orange, puis rouge
    const ratio = p.hp / p.maxHp;
    ctx.fillStyle = "#3a1a1c";
    ctx.fillRect(16, top + 25, 150, 12);
    if (ratio > 0.5) {
        ctx.fillStyle = "#4CAF50";
    } else if (ratio > 0.25) {
        ctx.fillStyle = "#e0a030";
    } else {
        ctx.fillStyle = "#d8363b";
    }
    ctx.fillRect(16, top + 25, 150 * ratio, 12);

    ctx.font = "bold 11px monospace";
    ctx.fillStyle = "#ffffff";
    if (p.hp <= 0) {
        ctx.fillText("KO", 172, top + 25);
    } else {
        ctx.fillText(p.hp + "/" + p.maxHp, 172, top + 25);
    }

    // L'or et les potions
    ctx.font = "bold 12px monospace";
    ctx.fillStyle = "gold";
    ctx.fillText("● " + p.gold, 16, top + 44);
    ctx.fillStyle = "#ff6b9a";
    ctx.fillText("⚗ " + p.potions, 80, top + 44);
}
//======= Écran de mort =======//
function drawGameOver() {
    // Voile noir sur toute la carte
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#d8363b";
    ctx.font = "bold 48px monospace";
    ctx.fillText("VOUS ÊTES MORT", canvas.width / 2, canvas.height / 2 - 20);

    ctx.fillStyle = "#ffffff";
    ctx.font = "18px monospace";
    ctx.fillText("Appuyez sur R pour rejouer", canvas.width / 2, canvas.height / 2 + 30);
}
//======= Minicarte (en haut à droite) =======//
function drawMinimap() {
    // Fond noir
    miniCtx.fillStyle = "#0b0b10";
    miniCtx.fillRect(0, 0, minimap.width, minimap.height);

    // Les cases de sol déjà explorées
    miniCtx.fillStyle = "#5a6070";
    for (let y = 0; y < mapHeight; y++) {
        for (let x = 0; x < mapWidth; x++) {
            if (isExplored(x, y) && !isWall(x, y)) {
                miniCtx.fillRect(x * MINI, y * MINI, MINI, MINI);
            }
        }
    }

    // L'escalier en vert (seulement s'il a été découvert)
    if (isExplored(stairs.x, stairs.y)) {
        miniCtx.fillStyle = "#9be37a";
        miniCtx.fillRect(stairs.x * MINI - 1, stairs.y * MINI - 1, MINI + 2, MINI + 2);
    }

    // Le joueur 1 en jaune
    miniCtx.fillStyle = "#ffd84a";
    miniCtx.fillRect(player.x * MINI - 1, player.y * MINI - 1, MINI + 2, MINI + 2);

    // Le joueur 2 en bleu (seulement en duo et s'il est en vie)
    if (duo && player2.hp > 0) {
        miniCtx.fillStyle = "#5ab4ff";
        miniCtx.fillRect(player2.x * MINI - 1, player2.y * MINI - 1, MINI + 2, MINI + 2);
    }
}

//  ======= DESSINER TOUT LE DONJON ============//

export function drawCanvas() {
    // Fond noir
    ctx.fillStyle = COLORS.void;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Le sol, les murs et l'escalier
    for (let y = 0; y < mapHeight; y++) {
        for (let x = 0; x < mapWidth; x++) {

            // Case jamais explorée : on ne dessine rien (reste noire)
            if (!isExplored(x, y)) {
                continue;
            }

            const px = x * TILE;
            const py = y * TILE;
            if (!isWall(x, y)) {
                drawFloor(px, py);
            } else if (isNearFloor(x, y)) {
                drawWall(x, y, px, py);
            }
            if (x === stairs.x && y === stairs.y) {
                drawStairs(px, py);
            }

            // Case explorée mais trop loin : on l'assombrit
            if (!isVisible(x, y)) {
                ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
                ctx.fillRect(px, py, TILE, TILE);
            }
        }
    }

    // Les potions (seulement si visibles)
    for (const potion of potions) {
        if (isVisible(potion.x, potion.y)) {
            drawPotion(potion.x * TILE, potion.y * TILE);
        }
    }

    // Les ennemis (seulement si visibles)
    for (const enemy of enemies) {
        if (isVisible(enemy.x, enemy.y)) {
            drawEnemy(enemy.x * TILE, enemy.y * TILE);
        }
    }

        // Les joueurs (en dernier pour qu'ils soient au-dessus)
    if (player.hp > 0) {
        drawPlayer(player.x * TILE, player.y * TILE, getPlayerSymbol(), "255, 220, 140");
    }
    if (duo && player2.hp > 0) {
         drawPlayer(player2.x * TILE, player2.y * TILE, getPlayer2Symbol(), "140, 200, 255");
    }

    // Le HUD : un cadre en solo, deux cadres en duo
    if (duo) {
        drawHud(player, "J1 · ÉTAGE " + floor, 8);
        drawHud(player2, "J2", 78);
    } else {
        drawHud(player, "ÉTAGE " + floor, 8);
    }

    drawMinimap();

    if (gameOver) {
        drawGameOver();
    }
}