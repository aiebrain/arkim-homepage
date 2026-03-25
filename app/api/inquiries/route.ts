import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import { createAdminClient } from "@/lib/supabase/admin";

const inquirySchema = z.object({
  type: z.enum(["corporate", "individual", "consulting", "general"]),
  company_name: z.string().optional(),
  contact_name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email address"),
  phone: z.string().optional(),
  position: z.string().optional(),
  employee_count: z.string().optional(),
  preferred_date: z.string().optional(),
  course_interest: z.string().optional(),
  message: z.string().min(1, "Message is required"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = inquirySchema.safeParse(body);

    if (!result.success) {
      const firstError = result.error.issues[0];
      return NextResponse.json(
        {
          success: false,
          error: firstError?.message || "Validation failed",
        },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { error } = await supabase.from("inquiries").insert({
      type: result.data.type,
      company_name: result.data.company_name || null,
      contact_name: result.data.contact_name,
      email: result.data.email,
      phone: result.data.phone || null,
      position: result.data.position || null,
      employee_count: result.data.employee_count || null,
      preferred_date: result.data.preferred_date || null,
      course_interest: result.data.course_interest || null,
      message: result.data.message,
    });

    if (error) {
      console.error("Error inserting inquiry:", error);
      return NextResponse.json(
        { success: false, error: "Failed to submit inquiry" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
