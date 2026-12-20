import { duo, gameOver, getName, player, player2 } from "./state.js";
import { addMessage } from "./journal.js";

const PRIX_POTION = 30;

export function installerBoutique(actualiserCarte) {
    const panneau = document.createElement("details");
    panneau.className = "boutique";
    panneau.open = true;
    const titre = document.createElement("summary");
    titre.textContent = "🧪 Boutique du donjon";
    panneau.appendChild(titre);

    const statut = document.createElement("p");
    statut.setAttribute("role", "status");

    function ajouterBouton(joueur, libelle) {
        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.textContent = libelle;

        bouton.addEventListener("click", () => {
            if (gameOver || joueur.hp <= 0) {
                statut.textContent = "Achat indisponible pour ce joueur.";
                return;
            }

            if (joueur.gold < PRIX_POTION) {
                statut.textContent = `Pas assez d’or (${joueur.gold}/${PRIX_POTION}).`;
                return;
            }

            joueur.gold -= PRIX_POTION;
            joueur.potions += 1;

            statut.textContent = `Potion achetée. Or restant : ${joueur.gold}.`;
            addMessage(`${getName(joueur)} achète une potion de soin !`, "success");
            actualiserCarte();
        });

        panneau.appendChild(bouton);
    }

    const libelle = `Acheter une potion · ${PRIX_POTION} pièces`;
    ajouterBouton(player, duo ? `J1 · ${libelle}` : libelle);

    if (duo) {
        ajouterBouton(player2, `J2 · ${libelle}`);
    }

    panneau.appendChild(statut);
    document.getElementById("messages").before(panneau);

    panneau.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.stopPropagation();
        }
    });
}