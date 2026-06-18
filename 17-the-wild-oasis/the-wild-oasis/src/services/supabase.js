import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://mjhqsiqqlfrhulrdglqo.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1qaHFzaXFxbGZyaHVscmRnbHFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY2NzA4NTEsImV4cCI6MjA4MjI0Njg1MX0.MYdkff2nXObMYydJcZPRALXdnaNw6vI0EWpVgvKZuqg";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
