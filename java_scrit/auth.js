
import { supabase } from "./supabase-config.js";

// ========================================
// ELEMENTS HTML
// ========================================

const formInscription =
    document.getElementById("form-inscription");

const formConnexion =
    document.getElementById("form-connexion");

const authMessage =
    document.getElementById("auth-message");

// Afficher un message à l'utilisateur
function afficherMessage(message, erreur = false) {
    authMessage.textContent = message;
    authMessage.style.color = erreur ? "red" : "green";
}

// Désactiver temporairement le bouton pendant une requête
function definirChargement(formulaire, chargement) {
    const bouton = formulaire.querySelector(
        'button[type="submit"]'
    );

    bouton.disabled = chargement;
}

// ========================================
// INSCRIPTION
// ========================================

formInscription.addEventListener("submit", async (event) => {
    event.preventDefault();

    const pseudo =
        document.getElementById("pseudo").value.trim();

    const email =
        document.getElementById("email-inscription")
            .value.trim();

    const motDePasse =
        document.getElementById("mdp-inscription").value;

    definirChargement(formInscription, true);
    afficherMessage("Création du compte en cours...");

    try {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: motDePasse,
            options: {
                data: {
                    pseudo: pseudo
                }
            }
        });

        if (error) {
            throw error;
        }
        


if (data.session) {
    afficherMessage("Inscription réussie");

    setTimeout(() => {
        window.location.href = "./selection_personnage.html";
    }, 1500);
} else {
    afficherMessage(
        "Impossible d'ouvrir une session.",
        true
    );
}


    } catch (error) {
        afficherMessage(
            "Inscription impossible : " + error.message,
            true
        );
    } finally {
        definirChargement(formInscription, false);
    }
});

// ========================================
// CONNEXION
// ========================================

formConnexion.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email =
        document.getElementById("email-connexion")
            .value.trim();

    const motDePasse =
        document.getElementById("mdp-connexion").value;

    definirChargement(formConnexion, true);
    afficherMessage("Connexion en cours...");

    try {
        const { data, error } =
            await supabase.auth.signInWithPassword({
                email: email,
                password: motDePasse
            });

        if (error) {
            throw error;
        }

        if (!data.session) {
            throw new Error("Aucune session créée.");
        }

        afficherMessage("Connexion réussie !");

        window.location.href = "./selection_personnage.html";

    } catch (error) {
        afficherMessage(
            "Connexion impossible : " + error.message,
            true
        );
    } finally {
        definirChargement(formConnexion, false);
    }
});
