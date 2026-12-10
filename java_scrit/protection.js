
import { supabase } from "./supabase-config.js";

// Page d'accueil du jeu
const accueil = new URL("../index.html", import.meta.url);

// ========================================
// VERIFIER LA CONNEXION
// ========================================
export async function verifierConnexion() {
    try {
        const { data, error } = await supabase.auth.getUser();

        if (error || !data.user) {
            window.location.replace(accueil.href);
            return false;
        }

        return true;

    } catch (erreur) {
        console.error("Erreur d'authentification :", erreur);
        window.location.replace(accueil.href);
        return false;
    }
}

// ========================================
// DECONNECTER LE JOUEUR
// ========================================
export async function deconnecter() {
    try {
        const { error } = await supabase.auth.signOut({
            scope: "local"
        });

        if (error) {
            throw error;
        }

        // Retour à la page d'accueil
        window.location.replace(accueil.href);

    } catch (erreur) {
        console.error("Erreur de déconnexion :", erreur);
        alert("Impossible de se déconnecter.");
    }
}
