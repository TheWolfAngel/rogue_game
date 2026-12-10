
import { supabase } from "./supabase-config.js";

// Vérifier que le joueur est connecté
export async function verifierConnexion() {

    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
        window.location.replace("./auth.html");
        return false;
    }

    return true;
}
