import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-supabase-url.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface DatabaseLead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  application: string;
  quantity: string;
  location: string;
  score: number;
  status: 'NEW LEAD' | 'AI QUALIFIED' | 'CONTACTED' | 'REQUIREMENT' | 'QUOTATION' | 'NEGOTIATION' | 'WON';
  created_at: string;
  summary?: string;
}
