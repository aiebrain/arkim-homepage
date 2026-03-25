export interface CourseCategory {
  id: string;
  name: string;
  name_en: string;
  description: string;
  display_order: number;
}

export interface CurriculumItem {
  title: string;
  title_en: string;
  items: string[];
  items_en: string[];
}

export interface Course {
  id: string;
  slug: string;
  category_id: string;
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  thumbnail_url: string;
  duration: string;
  target_audience: string;
  target_audience_en: string;
  curriculum: CurriculumItem[];
  instructor_ids: string[];
  price_info: string;
  price_info_en: string;
  is_featured: boolean;
  is_active: boolean;
  display_order: number;
  created_at: string;
}
