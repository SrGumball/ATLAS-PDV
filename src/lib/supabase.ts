import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://your-project.supabase.co';
const supabaseAnonKey = 'sb_publishable_KEV34r9QBefDpreyM99nvA_pJ3GnbK9';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
