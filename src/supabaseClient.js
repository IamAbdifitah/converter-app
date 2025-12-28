import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL ="https://dkcdnfdkdonnlbsautnz.supabase.co";
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRrY2RuZmRrZG9ubmxic2F1dG56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY3NTU3MDYsImV4cCI6MjA4MjMzMTcwNn0.36xjr_RjNF5iAPUVUrxvl6jOMvW58FH_tm-sOxGjR9w";

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase ENV variables are missing");
}

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
