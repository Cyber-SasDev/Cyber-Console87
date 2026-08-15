import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL =
    "https://gbloqwsezrdlzbsfnjft.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_z9SKrugy55j4w2qC3PLvsA_bcm9vqzP";

export const supabase =
    createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );