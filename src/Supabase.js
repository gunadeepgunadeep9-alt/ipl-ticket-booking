import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://oxwnavrdluhiqahaqqlk.supabase.co";
const supabaseKey = "sb_publishable_SsCabEPZpxNlpdYviRjlCw_Zqftdn1H";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
