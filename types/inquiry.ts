export enum InquiryType {
  Corporate = "corporate",
  Individual = "individual",
  Consulting = "consulting",
  General = "general",
}

export interface Inquiry {
  id: string;
  type: InquiryType;
  company_name: string | null;
  contact_name: string;
  email: string;
  phone: string;
  position: string | null;
  employee_count: string | null;
  preferred_date: string | null;
  course_interest: string | null;
  message: string;
  is_read: boolean;
  is_responded: boolean;
  created_at: string;
}
