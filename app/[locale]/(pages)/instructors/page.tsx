import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getInstructors } from "@/services/instructor";
import { Link } from "@/i18n/navigation";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, User } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "instructors" });

  return {
    title: `${t("badge")} | ARKIM`,
    description: t("subtitle"),
  };
}

export default async function InstructorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "instructors" });
  const instructors = await getInstructors();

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

      {/* Instructors Grid */}
      <SectionWrapper className="py-12 md:py-20">
        <MaxWidthWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {instructors.map((instructor, index) => (
              <AnimationContainer key={instructor.id} delay={index * 0.1}>
                <Link
                  href={{
                    pathname: "/instructors/[slug]",
                    params: { slug: instructor.slug },
                  }}
                  className="group block"
                >
                  <div className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/30 flex flex-col items-center text-center">
                    {/* Profile Image */}
                    <div className="relative size-36 md:size-40 rounded-full overflow-hidden bg-muted flex-shrink-0 mb-5">
                      {instructor.profile_image_url ? (
                        <img
                          src={instructor.profile_image_url}
                          alt={locale === "ko" ? instructor.name : instructor.name_en}
                          className="size-full object-cover"
                        />
                      ) : (
                        <div className="size-full flex items-center justify-center bg-primary/10">
                          <User className="size-14 text-primary" />
                        </div>
                      )}
                    </div>

                    <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {locale === "ko" ? instructor.name : instructor.name_en}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {locale === "ko" ? instructor.title : instructor.title_en}
                    </p>

                    {/* Bio Excerpt */}
                    <p className="text-sm text-muted-foreground line-clamp-3 mt-4 mb-4">
                      {locale === "ko" ? instructor.bio : instructor.bio_en}
                    </p>

                    {/* Specialties */}
                    <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                      {instructor.specialties.slice(0, 4).map((specialty) => (
                        <Badge
                          key={specialty}
                          variant="outline"
                          className="text-xs"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>

                    {/* View Profile Link */}
                    <div className="flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                      {t("view_profile")}
                      <ArrowRight className="size-4" />
                    </div>
                  </div>
                </Link>
              </AnimationContainer>
            ))}
          </div>

          {instructors.length === 0 && (
            <AnimationContainer>
              <div className="text-center py-20">
                <User className="size-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">
                  {locale === "ko"
                    ? "등록된 강사가 없습니다."
                    : "No instructors found."}
                </p>
              </div>
            </AnimationContainer>
          )}
        </MaxWidthWrapper>
      </SectionWrapper>
    </>
  );
}
