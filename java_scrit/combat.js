import {
    enemies,
    setGameOver,
    getAlivePlayers,
    getName
} from "./state.js";
 import { addMessage } from "./journal.js";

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
            addMessage("Tout le monde est mort !", "combat");
            addMessage("Fin de la partie.", "combat");
        }
        // L'autre joueur est encore en vie
        else {
            addMessage(getName(p) + " est KO ! Prenez l'escalier pour le ramener.", "combat");
        }
    }
    drawMap();
}
// ========================================
//  ATTAQUER LES ENNEMIS
// ========================================
export function attackEnemy(p,enemyIndex, drawMap){
    let enemy = enemies[enemyIndex];
    //infliger degat
    enemy.hp = enemy.hp - 1;
    //verifier si mort
    if(enemy.hp <= 0){
        p.gold = p.gold + enemy.gold;
        enemies.splice(enemyIndex, 1);
        addMessage("Gobelin vaincu !", "success");
        addMessage("Vous obtenez 10 pièces d'or.", "success");
    }
    else{
        addMessage("L'ennemi subit des dégâts. PV restants : " + enemy.hp,
            "combat");
    }
    drawMap();
}
