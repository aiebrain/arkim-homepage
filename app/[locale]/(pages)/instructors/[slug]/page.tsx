import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getInstructorBySlug } from "@/services/instructor";
import { getCourses } from "@/services/course";
import { Link } from "@/i18n/navigation";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  ExternalLink,
  Globe,
  User,
  MessageSquare,
} from "lucide-react";
import { Icon } from "@/components/icon";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const instructor = await getInstructorBySlug(slug);

  if (!instructor) {
    return { title: "Instructor Not Found | ARKIM" };
  }

  const name = locale === "ko" ? instructor.name : instructor.name_en;
  const title_text = locale === "ko" ? instructor.title : instructor.title_en;

  return {
    title: `${name} - ${title_text} | ARKIM`,
    description:
      locale === "ko"
        ? instructor.bio.slice(0, 160)
        : instructor.bio_en.slice(0, 160),
  };
}

export default async function InstructorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "instructors" });
  const tContact = await getTranslations({ locale, namespace: "contact" });
  const tCourses = await getTranslations({ locale, namespace: "courses" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const instructor = await getInstructorBySlug(slug);

  if (!instructor) {
    notFound();
  }

  // Fetch courses where this instructor is assigned
  const allCourses = await getCourses();
  const relatedCourses = allCourses.filter((course) =>
    course.instructor_ids.includes(instructor.id)
  );

  const name = locale === "ko" ? instructor.name : instructor.name_en;
  const title = locale === "ko" ? instructor.title : instructor.title_en;
  const bio = locale === "ko" ? instructor.bio : instructor.bio_en;

  return (
    <>
      {/* Back Button */}
      <SectionWrapper className="py-6 md:py-8">
        <MaxWidthWrapper>
          <Link
            href="/instructors"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            {t("all")}
          </Link>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Profile Hero Section */}
      <SectionWrapper className="py-8 md:py-16">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
              {/* Profile Image */}
              <div className="relative size-52 md:size-72 rounded-2xl overflow-hidden bg-muted flex-shrink-0 shadow-lg">
                {instructor.profile_image_url ? (
                  <img
                    src={instructor.profile_image_url}
                    alt={name}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="size-full flex items-center justify-center bg-primary/10">
                    <User className="size-16 text-primary" />
                  </div>
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <Badge variant="secondary" className="mb-3 px-3 py-1 text-sm">
                  {t("badge")}
                </Badge>
                <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                  {name}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">{title}</p>

                {/* Social Links */}
                {instructor.social_links && (
                  <div className="flex gap-3 mt-4">
                    {instructor.social_links.github && (
                      <a
                        href={instructor.social_links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Icon icon="mdi:github" className="size-5" />
                      </a>
                    )}
                    {instructor.social_links.linkedin && (
                      <a
                        href={instructor.social_links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Icon icon="mdi:linkedin" className="size-5" />
                      </a>
                    )}
                    {instructor.social_links.twitter && (
                      <a
                        href={instructor.social_links.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Icon icon="mdi:twitter" className="size-5" />
                      </a>
                    )}
                    {instructor.social_links.youtube && (
                      <a
                        href={instructor.social_links.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Icon icon="mdi:youtube" className="size-5" />
                      </a>
                    )}
                    {instructor.social_links.instagram && (
                      <a
                        href={instructor.social_links.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Icon icon="mdi:instagram" className="size-5" />
                      </a>
                    )}
                    {instructor.social_links.website && (
                      <a
                        href={instructor.social_links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Globe className="size-5" />
                      </a>
                    )}
                  </div>
                )}

                {/* Specialties */}
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-foreground mb-2">
                    {t("specialties")}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {instructor.specialties.map((specialty) => (
                      <Badge key={specialty} variant="outline" className="px-3 py-1">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Full Bio */}
      <SectionWrapper className="py-12 md:py-16 bg-muted/30">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="max-w-3xl">
              <p className="text-base leading-relaxed text-foreground/80 whitespace-pre-line">
                {bio}
              </p>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Career Highlights Timeline */}
      {instructor.career_highlights.length > 0 && (
        <SectionWrapper className="py-12 md:py-20">
          <MaxWidthWrapper>
            <AnimationContainer>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <Briefcase className="size-7 text-primary" />
                {t("career")}
              </h2>
            </AnimationContainer>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

              <div className="space-y-8">
                {instructor.career_highlights.map((highlight, index) => (
                  <AnimationContainer key={index} delay={index * 0.1}>
                    <div className="relative flex gap-6 md:gap-8">
                      {/* Timeline Dot */}
                      <div className="relative z-10 flex-shrink-0 size-8 md:size-12 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                        <span className="text-xs md:text-sm font-bold text-primary">
                          {highlight.year.slice(-2)}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-2">
                        <span className="text-sm font-semibold text-primary">
                          {highlight.year}
                        </span>
                        <p className="mt-1 text-foreground/80">
                          {locale === "ko"
                            ? highlight.description
                            : highlight.description_en}
                        </p>
                      </div>
                    </div>
                  </AnimationContainer>
                ))}
              </div>
            </div>
          </MaxWidthWrapper>
        </SectionWrapper>
      )}

      {/* Certifications */}
      {instructor.certifications.length > 0 && (
        <SectionWrapper className="py-12 md:py-20 bg-muted/30">
          <MaxWidthWrapper>
            <AnimationContainer>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <Award className="size-7 text-primary" />
                {t("certifications")}
              </h2>
            </AnimationContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {instructor.certifications.map((cert, index) => (
                <AnimationContainer key={index} delay={index * 0.08}>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
                    <div className="flex-shrink-0 size-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Award className="size-5 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {cert}
                    </span>
                  </div>
                </AnimationContainer>
              ))}
            </div>
          </MaxWidthWrapper>
        </SectionWrapper>
      )}

      {/* Related Courses */}
      {relatedCourses.length > 0 && (
        <SectionWrapper className="py-12 md:py-20">
          <MaxWidthWrapper>
            <AnimationContainer>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
                {locale === "ko" ? "담당 교육과정" : "Courses by this Instructor"}
              </h2>
            </AnimationContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCourses.map((course, index) => (
                <AnimationContainer key={course.id} delay={index * 0.1}>
                  <Link
                    href={{
                      pathname: "/courses/[slug]",
                      params: { slug: course.slug },
                    }}
                    className="group block"
                  >
                    <div className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {locale === "ko" ? course.title : course.title_en}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                        {locale === "ko" ? course.subtitle : course.subtitle_en}
                      </p>
                      <div className="mt-3 flex items-center gap-1 text-sm font-medium text-primary">
                        {tCourses("view_detail")}
                        <ArrowRight className="size-4" />
                      </div>
                    </div>
                  </Link>
                </AnimationContainer>
              ))}
            </div>
          </MaxWidthWrapper>
        </SectionWrapper>
      )}

      {/* CTA */}
      <SectionWrapper className="py-16 md:py-24 bg-primary/5">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                {locale === "ko"
                  ? "교육 문의가 있으신가요?"
                  : "Interested in our training?"}
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                {locale === "ko"
                  ? "전문 상담사가 교육 과정에 대해 자세히 안내해드립니다."
                  : "Our specialists will guide you through our training programs."}
              </p>
              <Link href="/contact">
                <Button className="rounded-full px-8 h-11 text-base">
                  <MessageSquare className="size-4 mr-2" />
                  {tContact("badge")}
                </Button>
              </Link>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>
    </>
  );
}
