
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://daiydeopqpseimewoozo.supabase.co'

const supabasePublishableKey = 'sb_publishable_wBQjb9P01Qy-iXJMy6GOzA_8xrRUzWG'

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
)
