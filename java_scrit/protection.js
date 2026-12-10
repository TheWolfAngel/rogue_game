
import { supabase } from "./supabase-config.js";

export async function verifierConnexion() {
    try {
        const { data, error } = await supabase.auth.getUser();

        if (error || !data.user) {
            retourAccueil();
            return false;
        }

        return true;

    } catch (erreur) {
        console.error("Erreur de connexion :", erreur);
        retourAccueil();
        return false;
    }
}

function retourAccueil() {
    const accueil = new URL("../index.html", import.meta.url);
    window.location.replace(accueil.href);
}
