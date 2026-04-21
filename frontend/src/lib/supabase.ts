import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://yxxszmrxilvidomvobxn.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl4eHN6bXJ4aWx2aWRvbXZvYnhuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3MDM2MzQsImV4cCI6MjA5MjI3OTYzNH0.KIPY9EctqKjfOdfta434G9ekPjuiSUpp7lPbBuMKKz8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// User role types
export type UserRole = 'super_admin' | 'visitor';

// Extended user profile interface
export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  full_name?: string;
  created_at?: string;
  must_change_password: boolean;
}

