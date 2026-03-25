"use server";

import type { Testimonial, Partner } from "@/types/testimonial";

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

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching testimonials:", error);
      return [];
    }

    return data as Testimonial[];
  } catch {
    return [];
  }
}

export async function getPartners(): Promise<Partner[]> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching partners:", error);
      return [];
    }

    return data as Partner[];
  } catch {
    return [];
  }
}
