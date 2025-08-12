import { createClient } from '@supabase/supabase-js'

// Demo configuration - replace with your actual Supabase URL and key
const supabaseUrl = 'https://your-project.supabase.co'
const supabaseKey = 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseKey)