export interface CareerHighlight {
  year: string;
  description: string;
  description_en: string;
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  website?: string;
  twitter?: string;
  youtube?: string;
  instagram?: string;
}

export interface Instructor {
  id: string;
  slug: string;
  name: string;
  name_en: string;
  title: string;
  title_en: string;
  bio: string;
  bio_en: string;
  profile_image_url: string;
  specialties: string[];
  career_highlights: CareerHighlight[];
  certifications: string[];
  social_links: SocialLinks;
  display_order: number;
  is_active: boolean;
  created_at: string;
}
