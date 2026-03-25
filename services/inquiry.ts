"use server";

import { z } from "zod/v4";

const inquirySchema = z.object({
  type: z.enum(["corporate", "individual", "consulting", "general"]),
  company_name: z.string().optional(),
  contact_name: z.string().min(1, "이름을 입력해주세요"),
  email: z.email("올바른 이메일 주소를 입력해주세요"),
  phone: z.string().min(1, "연락처를 입력해주세요"),
  position: z.string().optional(),
  employee_count: z.string().optional(),
  preferred_date: z.string().optional(),
  course_interest: z.string().optional(),
  message: z.string().min(1, "문의 내용을 입력해주세요"),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export async function submitInquiry(
  data: InquiryInput
): Promise<{ success: boolean; error?: string }> {
  const result = inquirySchema.safeParse(data);

  if (!result.success) {
    const firstError = result.error.issues[0];
    return {
      success: false,
      error: firstError?.message || "입력값을 확인해주세요",
    };
  }

  try {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      return { success: false, error: "데이터베이스가 설정되지 않았습니다." };
    }

    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();

    const { error } = await supabase.from("inquiries").insert({
      type: result.data.type,
      company_name: result.data.company_name || null,
      contact_name: result.data.contact_name,
      email: result.data.email,
      phone: result.data.phone,
      position: result.data.position || null,
      employee_count: result.data.employee_count || null,
      preferred_date: result.data.preferred_date || null,
      course_interest: result.data.course_interest || null,
      message: result.data.message,
    });

    if (error) {
      console.error("Error submitting inquiry:", error);
      return { success: false, error: "문의 전송에 실패했습니다. 다시 시도해주세요." };
    }

    return { success: true };
  } catch {
    return { success: false, error: "문의 전송에 실패했습니다. 다시 시도해주세요." };
  }
}
