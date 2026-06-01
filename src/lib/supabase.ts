import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Client-side Supabase instance (safe — uses anon key)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types for the appointments table
export interface AppointmentRow {
  id?: string
  name: string
  phone: string
  email: string | null
  treatment: string | null
  preferred_date: string | null
  message: string | null
  submission_time_ist: string
  status: 'new' | 'contacted' | 'confirmed' | 'completed'
  created_at?: string
}
