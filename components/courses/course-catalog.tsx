"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AnimationContainer } from "@/components/animation-container";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ArrowRight, Clock, Users, BookOpen, Star } from "lucide-react";
import type { Course, CourseCategory } from "@/types/course";

interface CourseCatalogProps {
  courses: Course[];
  categories: CourseCategory[];
  locale: string;
}

export function CourseCatalog({
  courses,
  categories,
  locale,
}: CourseCatalogProps) {
  const t = useTranslations("courses");
  const [activeTab, setActiveTab] = useState("all");

  const filteredCourses =
    activeTab === "all"
      ? courses
      : courses.filter((course) => course.category_id === activeTab);

  return (
    <div>
      {/* Category Tabs */}
      <Tabs defaultValue="all" onValueChange={setActiveTab}>
        <div className="flex justify-center mb-10">
          <TabsList variant="line" className="flex-wrap">
            <TabsTrigger value="all">{t("category_all")}</TabsTrigger>
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                {locale === "ko" ? category.name : category.name_en}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {/* All Tab and Category Tabs share the same grid */}
        <TabsContent value={activeTab}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course, index) => (
              <AnimationContainer key={course.id} delay={index * 0.08}>
                <CourseCard course={course} locale={locale} />
              </AnimationContainer>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-20">
              <BookOpen className="size-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">
                {locale === "ko"
                  ? "해당 카테고리의 교육과정이 없습니다."
                  : "No courses found in this category."}
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CourseCard({ course, locale }: { course: Course; locale: string }) {
  const t = useTranslations("courses");

  const title = locale === "ko" ? course.title : course.title_en;
  const subtitle = locale === "ko" ? course.subtitle : course.subtitle_en;
  const target = locale === "ko" ? course.target_audience : course.target_audience_en;

  return (
    <Link
      href={{
        pathname: "/courses/[slug]",
        params: { slug: course.slug },
      }}
      className="group block h-full"
    >
      <div className="relative flex flex-col h-full overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/30">
        {/* Thumbnail Placeholder */}
        <div className="relative h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center overflow-hidden">
          {course.thumbnail_url ? (
            <img
              src={course.thumbnail_url}
              alt={title}
              className="size-full object-cover"
            />
          ) : (
            <BookOpen className="size-12 text-primary/40" />
          )}
          {course.is_featured && (
            <div className="absolute top-3 right-3">
              <Badge className="bg-primary text-primary-foreground px-2 py-0.5 text-xs">
                <Star className="size-3 mr-1" />
                {t("featured")}
              </Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">
            {subtitle}
          </p>

          {/* Meta Info */}
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
            {course.duration && (
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {course.duration}
              </span>
            )}
            {target && (
              <span className="flex items-center gap-1">
                <Users className="size-3.5" />
                {target}
              </span>
            )}
          </div>

          {/* View Detail */}
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <span className="text-sm font-medium text-primary group-hover:gap-2 flex items-center gap-1 transition-all">
              {t("view_detail")}
              <ArrowRight className="size-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
