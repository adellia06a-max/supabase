import { createClient } from "@supabase/supabase-js";   

const supabaseUrl = "https://fkgyrnvlpknloyiaoiaj.supabase.co";
const supabaseKey = "sb_publishable_2aaYH7rbG3ALk1lvXuckxQ_3lYKbt9y";

export const supabase = createClient(supabaseUrl, supabaseKey);