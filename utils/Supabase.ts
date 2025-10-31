
import { createClient } from '@supabase/supabase-js'

    const SupabaseURL = process.env.EXPO_PUBLIC_SUPABASE_URL!
    const SupabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY!
    if (!SupabaseURL || !SupabaseKey) {
        console.error("❌ Supabase credentials are missing. Check your .env file.")
        }
   export const supabase = createClient(SupabaseURL,SupabaseKey)
