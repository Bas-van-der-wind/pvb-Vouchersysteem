import "react-native-url-polyfill/auto";
import { createClient } from "@supabase/supabase-js";
import asyncStorage from "@react-native-async-storage/async-storage";

const URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const KEY = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!URL || !KEY) {
    throw new Error("De supabase gegevens ontbreken in .env");
}

export const supabase = createClient(URL, KEY, {
    auth: {
        storage: asyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});