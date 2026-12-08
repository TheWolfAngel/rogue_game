// ========================================
// MUSIQUE DU JEU
// ========================================

// La musique de fond (le chemin part de la page html)
const musique = new Audio("../sons/musique.mp3");
musique.loop = true;
musique.volume = 0.4;

let musiqueDemarree = false;

// Les navigateurs bloquent le son avant la première touche ou le premier clic.
// On démarre donc la musique à la première touche appuyée.
function demarrerMusique() {
    if (musiqueDemarree) {
        return;
    }
    musiqueDemarree = true;
    musique.play().catch(function () {
        musiqueDemarree = false;
    });
}

// Touche M : couper ou remettre le son
function basculerSon(event) {
    if (event.key.toLowerCase() === "m") {
        musique.muted = !musique.muted;
    }
}

document.addEventListener("keydown", demarrerMusique);
document.addEventListener("keydown", basculerSon);
// ========================================
// BRUITAGES
// ========================================
const sonAttaque = new Audio("../sons/attaque.mp3");
const sonPotion = new Audio("../sons/potion.mp3");
const sonMort = new Audio("../sons/mort.mp3");

function jouerSon(son) {
    son.muted = musique.muted;
    son.currentTime = 0;
    son.play().catch(function () {});
}

export function jouerAttaque() {
    jouerSon(sonAttaque);
}

export function jouerPotion() {
    jouerSon(sonPotion);
}

export function jouerMort() {
    jouerSon(sonMort);
}

// ========================================
// SON SUR TELEPHONE (iPhone)
// ========================================
let sonsDebloques = false;

// Safari demande un vrai toucher pour autoriser chaque son.
// Au premier toucher, on "réveille" les bruitages en silence.
function debloquerSons() {
    if (sonsDebloques) {
        return;
    }
    sonsDebloques = true;

    const tousLesSons = [sonAttaque, sonPotion, sonMort];
    for (let i = 0; i < tousLesSons.length; i++) {
        const son = tousLesSons[i];
        son.muted = true;
        const promesse = son.play();
        promesse.then(function () {
            son.pause();
            son.currentTime = 0;
        });
        promesse.catch(function () {
            sonsDebloques = false;
        });
    }
}

function premierToucher() {
    demarrerMusique();
    debloquerSons();
}

document.addEventListener("touchend", premierToucher);
document.addEventListener("pointerup", premierToucher);