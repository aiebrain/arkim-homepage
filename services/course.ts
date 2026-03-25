"use server";

import type { Course, CourseCategory } from "@/types/course";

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

export async function getCourses(): Promise<Course[]> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching courses:", error);
      return [];
    }

    return data as Course[];
  } catch {
    return [];
  }
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .single();

    if (error) {
      console.error("Error fetching course:", error);
      return null;
    }

    return data as Course;
  } catch {
    return null;
  }
}

export async function getFeaturedCourses(): Promise<Course[]> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("is_active", true)
      .eq("is_featured", true)
      .order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching featured courses:", error);
      return [];
    }

    return data as Course[];
  } catch {
    return [];
  }
}

export async function getCourseCategories(): Promise<CourseCategory[]> {
  try {
    const supabase = await getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("course_categories")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching course categories:", error);
      return [];
    }

    return data as CourseCategory[];
  } catch {
    return [];
  }
}
