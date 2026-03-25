import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getCourses } from "@/services/course";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";
import { Badge } from "@/components/ui/badge";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { ContactInfo } from "@/components/contact/contact-info";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  return {
    title: `${t("badge")} | ARKIM`,
    description: t("subtitle"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  // Fetch courses for the course interest dropdown
  const courses = await getCourses();
  const courseOptions = courses.map((course) => ({
    value: course.slug,
    label: locale === "ko" ? course.title : course.title_en,
  }));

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
              <p className="mt-4 text-lg text-muted-foreground whitespace-pre-line">
                {t("subtitle")}
              </p>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Form + Contact Info */}
      <SectionWrapper className="py-12 md:py-20">
        <MaxWidthWrapper>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form - Left Side */}
            <div className="lg:col-span-2">
              <AnimationContainer>
                <InquiryForm courseOptions={courseOptions} locale={locale} />
              </AnimationContainer>
            </div>

            {/* Contact Info - Right Side */}
            <div>
              <AnimationContainer delay={0.2}>
                <ContactInfo locale={locale} />
              </AnimationContainer>
            </div>
          </div>
        </MaxWidthWrapper>
      </SectionWrapper>
    </>
  );
}
