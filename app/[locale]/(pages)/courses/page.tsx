import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getCourses, getCourseCategories } from "@/services/course";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";
import { Badge } from "@/components/ui/badge";
import { CourseCatalog } from "@/components/courses/course-catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "courses" });

  return {
    title: `${t("badge")} | ARKIM`,
    description: t("subtitle"),
  };
}

export default async function CoursesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "courses" });

  const [courses, categories] = await Promise.all([
    getCourses(),
    getCourseCategories(),
  ]);

  return (
    <>
      {/* Page Header */}
      <SectionWrapper className="py-16 md:py-24">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="secondary" className="mb-4 px-3 py-1 text-sm">
                {t("badge")}
              </Badge>
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground whitespace-pre-line">
                {t("title")}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                {t("subtitle")}
              </p>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Course Catalog */}
      <SectionWrapper className="py-12 md:py-20">
        <MaxWidthWrapper>
          <CourseCatalog
            courses={courses}
            categories={categories}
            locale={locale}
          />
        </MaxWidthWrapper>
      </SectionWrapper>
    </>
  );
}
