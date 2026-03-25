"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";
import { Icon } from "@iconify/react";
import type { Course, CourseCategory } from "@/types/course";

interface CoursesHighlightProps {
  courses: Course[];
  categories: CourseCategory[];
}

export function CoursesHighlight({ courses, categories }: CoursesHighlightProps) {
  const t = useTranslations("courses");
  const locale = useLocale();

  const tabCategories = [
    { id: "all", label: t("category_all") },
    ...categories.map((cat) => ({
      id: cat.id,
      label: locale === "ko" ? cat.name : cat.name_en,
    })),
  ];

  const getCoursesByCategory = (categoryId: string) => {
    if (categoryId === "all") return courses;
    return courses.filter((course) => course.category_id === categoryId);
  };

  const renderCourseCard = (course: Course, index: number) => (
    <AnimationContainer key={course.id} delay={index * 0.1}>
      <div className="group rounded-2xl bg-card border border-border/50 overflow-hidden hover:border-primary/20 hover:shadow-lg transition-all duration-300">
        {/* Thumbnail placeholder */}
        <div className="relative h-48 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary flex items-center justify-center">
          <Icon icon="solar:square-academic-cap-bold-duotone" className="size-16 text-primary/30" />
          {course.is_featured && (
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
              {t("featured")}
            </Badge>
          )}
        </div>

        <div className="p-6">
          <h3 className="font-display text-lg font-semibold text-foreground line-clamp-2">
            {locale === "ko" ? course.title : course.title_en}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {locale === "ko" ? course.subtitle : course.subtitle_en}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Icon icon="solar:clock-circle-bold-duotone" className="size-4 text-primary/60" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Icon icon="solar:users-group-rounded-bold-duotone" className="size-4 text-primary/60" />
              <span>{locale === "ko" ? course.target_audience : course.target_audience_en}</span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-sm font-medium text-primary">
              {locale === "ko" ? course.price_info : course.price_info_en}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="text-primary hover:text-primary/80"
              render={<Link href={`/courses/${course.slug}` as any} />}
            >
              {t("view_detail")}
              <Icon icon="solar:arrow-right-linear" className="size-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </AnimationContainer>
  );

  const renderEmptyState = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <AnimationContainer key={i} delay={i * 0.1}>
          <div className="rounded-2xl bg-card border border-border/50 overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary flex items-center justify-center">
              <Icon icon="solar:square-academic-cap-bold-duotone" className="size-16 text-primary/30" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">
                {locale === "ko" ? `교육과정 ${i}` : `Course ${i}`}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {locale === "ko"
                  ? "AI 실무 역량을 키울 수 있는 체계적인 교육과정입니다."
                  : "A systematic curriculum to build practical AI capabilities."}
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Icon icon="solar:clock-circle-bold-duotone" className="size-4 text-primary/60" />
                <span>{locale === "ko" ? "4주 과정" : "4-week course"}</span>
              </div>
            </div>
          </div>
        </AnimationContainer>
      ))}
    </div>
  );

  return (
    <SectionWrapper id="courses">
      <MaxWidthWrapper>
        <AnimationContainer>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-medium mb-6">
              {t("badge")}
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.2] whitespace-pre-line">
              {t("title")}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {t("subtitle")}
            </p>
          </div>
        </AnimationContainer>

        {courses.length === 0 && categories.length === 0 ? (
          renderEmptyState()
        ) : (
          <Tabs defaultValue="all">
            <div className="flex justify-center mb-10">
              <TabsList className="h-auto p-1 bg-muted/80 rounded-full">
                {tabCategories.map((cat) => (
                  <TabsTrigger
                    key={cat.id}
                    value={cat.id}
                    className="rounded-full px-5 py-2 text-sm"
                  >
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {tabCategories.map((cat) => (
              <TabsContent key={cat.id} value={cat.id}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {getCoursesByCategory(cat.id).map((course, index) =>
                    renderCourseCard(course, index)
                  )}
                </div>
                {getCoursesByCategory(cat.id).length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    {locale === "ko"
                      ? "해당 카테고리의 교육과정이 준비 중입니다."
                      : "Courses in this category are being prepared."}
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        )}

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-8 h-11"
            render={<Link href="/courses" />}
          >
            {t("view_detail")}
          </Button>
        </div>
      </MaxWidthWrapper>
    </SectionWrapper>
  );
}
