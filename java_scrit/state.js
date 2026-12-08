
// ========================================
// CARTE DU DONJON
// ========================================
export const mapWidth = 60;
export const mapHeight = 30;
export let map = [];

// ========================================
// JOUEUR
// ========================================
export let player = {
    x: 0,
    y: 0,
    gold: 0,
    hp: 10,
    maxHp: 10,
    potions: 0
};
export let gameOver = false;

// ========================================
// ENNEMIS
// ========================================
export let enemies = [];

// ========================================
// POTIONS
// ========================================
export let potions = [];

// ========================================
// GAME OVER 
// ========================================
export function setGameOver(value){
 gameOver = value;
}

//======== Etage et escalier ========//
export let floor = 1;
export let stairs = { x: 0, y:0 };
export function setFloor(value)
{
    floor = value;
}

//======== Mode duo ========//
export let duo = false;
export function setDuo(value) {
    duo = value;
}

// Le deuxième joueur
export let player2 = {
    x: 0,
    y: 0,
    gold: 0,
    hp: 10,
    maxHp: 10,
    potions: 0
};

// Liste des joueurs encore en vie
export function getAlivePlayers() {
    let list = [];
    if (player.hp > 0) {
        list.push(player);
    }
    if (duo && player2.hp > 0) {
        list.push(player2);
    }
    return list;
}

// Est-ce qu'un joueur vivant est sur cette case ?
export function isPlayerAt(x, y) {
    for (let p of getAlivePlayers()) {
        if (p.x === x && p.y === y) {
            return true;
        }
    }
    return false;
}

// Nom à afficher dans le journal
export function getName(p) {
    if (!duo) {
        return "Vous";
    }
    if (p === player) {
        return "Joueur 1";
    }
    return "Joueur 2";
}
