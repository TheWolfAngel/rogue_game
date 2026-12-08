
import { createClient } from
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Configuration du projet Rogue Game
const SUPABASE_URL = "https://swqmzmpnyxsqxiodsyps.supabase.co";

const SUPABASE_KEY = "sb_publishable_MqJlSGt3QRik6IkmjSxqSQ_AhkCJ-uf";

// Initialisation du client Supabase
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
