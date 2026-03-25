import { getTranslations } from "next-intl/server";
import { getCourses, getCourseCategories } from "@/services/course";
import { HeroSection } from "@/components/landing/hero-section";
import { ValueSection } from "@/components/landing/value-section";
import { InstructorsPreview } from "@/components/landing/instructors-preview";
import { CoursesHighlight } from "@/components/landing/courses-highlight";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { PartnersSection } from "@/components/landing/partners-section";
import { CTASection } from "@/components/landing/cta-section";

export async function generateMetadata() {
  const t = await getTranslations("metadata");
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function HomePage() {
  const [courses, categories] = await Promise.all([
    getCourses(),
    getCourseCategories(),
  ]);

  return (
    <>
      <HeroSection />
      <ValueSection />
      <InstructorsPreview />
      <CoursesHighlight courses={courses} categories={categories} />
      <TestimonialsSection />
      <PartnersSection />
      <CTASection />
    </>
  );
}
