import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://huetpzlrmsuagjybhdaj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh1ZXRwemxybXN1YWdqeWJoZGFqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4ODEyNDAsImV4cCI6MjA5NDQ1NzI0MH0.AYhX2PrREa6z9UDSC-sCFpFTRy5s9GDFQXBPji_k5Po';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
