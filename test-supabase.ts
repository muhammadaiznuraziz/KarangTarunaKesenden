import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL || "https://bjgtathwovkrjalqguku.supabase.co";
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_qoviI7h1KuE-Fx0-M6-Vpw_eusHYtSF";

console.log("Supabase URL:", supabaseUrl);
console.log("Supabase Key length:", supabaseAnonKey ? supabaseAnonKey.length : 0);

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  try {
    const { data, error } = await supabase.from("nk_singletons").select("key").limit(1);
    if (error) {
      console.error("Error from Supabase query:", error);
      if (error.code === "P0001" || error.message.includes("does not exist")) {
        console.log("Connected successfully, but tables do not exist.");
      } else {
        console.log("Failed to connect to Supabase.");
      }
    } else {
      console.log("Successfully connected! Data:", data);
    }
  } catch (err) {
    console.error("Exception occurred:", err);
  }
}

test();
