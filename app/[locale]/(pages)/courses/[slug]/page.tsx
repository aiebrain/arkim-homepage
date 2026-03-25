import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/services/course";
import { getInstructors } from "@/services/instructor";
import { Link } from "@/i18n/navigation";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  ArrowLeft,
  Clock,
  Users,
  BookOpen,
  User,
  CreditCard,
  MessageSquare,
  CheckCircle,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return { title: "Course Not Found | ARKIM" };
  }

  const title = locale === "ko" ? course.title : course.title_en;
  const description = locale === "ko" ? course.description : course.description_en;

  return {
    title: `${title} | ARKIM`,
    description: description.slice(0, 160),
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "courses" });
  const tContact = await getTranslations({ locale, namespace: "contact" });
  const tInstructors = await getTranslations({ locale, namespace: "instructors" });

  const course = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  // Fetch instructors assigned to this course
  const allInstructors = await getInstructors();
  const courseInstructors = allInstructors.filter((instructor) =>
    course.instructor_ids.includes(instructor.id)
  );

  const title = locale === "ko" ? course.title : course.title_en;
  const subtitle = locale === "ko" ? course.subtitle : course.subtitle_en;
  const description = locale === "ko" ? course.description : course.description_en;
  const target = locale === "ko" ? course.target_audience : course.target_audience_en;
  const priceInfo = locale === "ko" ? course.price_info : course.price_info_en;

  return (
    <>
      {/* Back Button */}
      <SectionWrapper className="py-6 md:py-8">
        <MaxWidthWrapper>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            {t("badge")}
          </Link>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Course Header */}
      <SectionWrapper className="py-8 md:py-16">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="max-w-4xl">
              {course.is_featured && (
                <Badge className="mb-4 bg-primary text-primary-foreground px-3 py-1">
                  {t("featured")}
                </Badge>
              )}
              <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                {title}
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground">
                {subtitle}
              </p>

              {/* Meta Badges */}
              <div className="mt-6 flex flex-wrap gap-4">
                {course.duration && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-sm">
                    <Clock className="size-4 text-primary" />
                    <span className="font-medium">{t("duration")}:</span>
                    <span className="text-muted-foreground">
                      {course.duration}
                    </span>
                  </div>
                )}
                {target && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-sm">
                    <Users className="size-4 text-primary" />
                    <span className="font-medium">{t("target")}:</span>
                    <span className="text-muted-foreground">{target}</span>
                  </div>
                )}
              </div>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Description */}
      <SectionWrapper className="py-12 md:py-16 bg-muted/30">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="max-w-3xl">
              <p className="text-base leading-relaxed text-foreground/80 whitespace-pre-line">
                {description}
              </p>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Curriculum Accordion */}
      {course.curriculum && course.curriculum.length > 0 && (
        <SectionWrapper className="py-12 md:py-20">
          <MaxWidthWrapper>
            <AnimationContainer>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <BookOpen className="size-7 text-primary" />
                {t("curriculum")}
              </h2>
            </AnimationContainer>

            <div className="max-w-3xl">
              <Accordion>
                {course.curriculum.map((module, index) => (
                  <AnimationContainer key={index} delay={index * 0.08}>
                    <AccordionItem value={`module-${index}`}>
                      <AccordionTrigger className="text-base font-semibold py-4">
                        <span className="flex items-center gap-3">
                          <span className="flex-shrink-0 size-7 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center">
                            {index + 1}
                          </span>
                          {locale === "ko" ? module.title : module.title_en}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2 pl-10 pb-2">
                          {(locale === "ko" ? module.items : module.items_en).map(
                            (item, itemIndex) => (
                              <li
                                key={itemIndex}
                                className="flex items-start gap-2 text-muted-foreground"
                              >
                                <CheckCircle className="size-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </AnimationContainer>
                ))}
              </Accordion>
            </div>
          </MaxWidthWrapper>
        </SectionWrapper>
      )}

      {/* Instructors */}
      {courseInstructors.length > 0 && (
        <SectionWrapper className="py-12 md:py-20 bg-muted/30">
          <MaxWidthWrapper>
            <AnimationContainer>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <User className="size-7 text-primary" />
                {tInstructors("badge")}
              </h2>
            </AnimationContainer>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {courseInstructors.map((instructor, index) => (
                <AnimationContainer key={instructor.id} delay={index * 0.1}>
                  <Link
                    href={{
                      pathname: "/instructors/[slug]",
                      params: { slug: instructor.slug },
                    }}
                    className="group block"
                  >
                    <div className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
                      <div className="relative size-16 rounded-full overflow-hidden bg-muted flex-shrink-0">
                        {instructor.profile_image_url ? (
                          <img
                            src={instructor.profile_image_url}
                            alt={
                              locale === "ko"
                                ? instructor.name
                                : instructor.name_en
                            }
                            className="size-full object-cover"
                          />
                        ) : (
                          <div className="size-full flex items-center justify-center bg-primary/10">
                            <User className="size-6 text-primary" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {locale === "ko"
                            ? instructor.name
                            : instructor.name_en}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {locale === "ko"
                            ? instructor.title
                            : instructor.title_en}
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {instructor.specialties.slice(0, 3).map((s) => (
                            <Badge
                              key={s}
                              variant="outline"
                              className="text-[10px] px-1.5"
                            >
                              {s}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimationContainer>
              ))}
            </div>
          </MaxWidthWrapper>
        </SectionWrapper>
      )}

      {/* Price Info + CTA */}
      <SectionWrapper className="py-16 md:py-24">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="max-w-2xl mx-auto text-center">
              {/* Price Info */}
              {priceInfo && (
                <div className="mb-8 p-6 rounded-2xl bg-card border border-border shadow-sm">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CreditCard className="size-5 text-primary" />
                    <h3 className="font-semibold text-foreground">
                      {t("price")}
                    </h3>
                  </div>
                  <p className="text-lg font-display font-bold text-primary">
                    {priceInfo}
                  </p>
                </div>
              )}

              {/* CTA */}
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                {locale === "ko"
                  ? "이 과정이 궁금하신가요?"
                  : "Interested in this course?"}
              </h2>
              <p className="text-muted-foreground mb-8">
                {locale === "ko"
                  ? "문의를 남겨주시면 교육 담당자가 자세히 안내해드립니다."
                  : "Leave an inquiry and our training specialist will contact you."}
              </p>
              <Link href="/contact">
                <Button className="rounded-full px-8 h-11 text-base">
                  <MessageSquare className="size-4 mr-2" />
                  {t("inquire")}
                </Button>
              </Link>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>
    </>
  );
}
