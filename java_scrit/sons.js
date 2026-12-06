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
