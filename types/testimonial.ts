export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  content_en: string;
  avatar_url: string;
}

export interface Partner {
  id: string;
  name: string;
  logo_url: string;
  website_url: string;
  display_order: number;
}
