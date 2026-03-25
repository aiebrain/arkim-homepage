"use server";

import type { Instructor } from "@/types/instructor";

async function getSupabase() {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return null;
  }
  const { createClient } = await import("@/lib/supabase/server");
  return createClient();
}

export async function getInstructors(): Promise<Instructor[]> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("instructors")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching instructors:", error);
      return [];
    }

    return data as Instructor[];
  } catch {
    return [];
  }
}

export async function getInstructorBySlug(
  slug: string
): Promise<Instructor | null> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("instructors")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .single();

    if (error) {
      console.error("Error fetching instructor:", error);
      return null;
    }

    return data as Instructor;
  } catch {
    return null;
  }
}

export async function getFeaturedInstructors(): Promise<Instructor[]> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("instructors")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .limit(4);

    if (error) {
      console.error("Error fetching featured instructors:", error);
      return [];
    }

    return data as Instructor[];
  } catch {
    return [];
  }
}
