import { supabase } from "./supabase";
import type { GuestbookEntry } from "..";

const COLUMNS = "id, visitor_number, name, emoticon, created_at";

export async function getRecentGuests(limit = 5): Promise<GuestbookEntry[]> {
  const { data, error } = await supabase
    .from("guestbook_entries")
    .select(COLUMNS)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

export async function getTotalGuests(): Promise<number> {
    const {count, error} = await supabase
        .from("guestbook_entries")
        .select('*', {count: 'exact', head: true});
    if (error) throw error;
    return count ?? 0;
}

export async function signGuestbook(name: string, emoticon: string): Promise<GuestbookEntry> {
  const { data, error } = await supabase
    .from("guestbook")
    .insert({ name: name.trim(), emoticon })
    .select("id")
    .single();
  if (error) throw error;

  const { data: entry, error: fetchError } = await supabase
    .from("guestbook_entries")
    .select(COLUMNS)
    .eq("id", data.id)
    .single();
  if (fetchError) throw fetchError;
  return entry;
}