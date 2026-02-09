import { createClient } from "@supabase/supabase-js";

const supabasUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabasUrl, supabaseAnonKey);