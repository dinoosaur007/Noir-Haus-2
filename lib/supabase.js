import { createClient } from "@supabase/supabase-js";

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Supabase environment variables are missing.");
  }

  return createClient(url, key, {
    auth: {
      persistSession: false
    }
  });
}

export async function createBooking(booking) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.from("bookings").insert(booking).select().single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function listBookings() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.from("bookings").select("*").order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
