import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Target,
  Eye,
  Lightbulb,
  Wrench,
  TrendingUp,
  Users,
  MessageSquare,
  Sparkles,
  Building2,
  GraduationCap,
  Award,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return {
    title: `${t("badge")} | ARKIM`,
    description: t("description"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  const tCta = await getTranslations({ locale, namespace: "cta" });
  const tContact = await getTranslations({ locale, namespace: "contact" });

  const coreValues = [
    {
      icon: Wrench,
      title: t("value_1_title"),
      description: t("value_1_description"),
    },
    {
      icon: Lightbulb,
      title: t("value_2_title"),
      description: t("value_2_description"),
    },
    {
      icon: TrendingUp,
      title: t("value_3_title"),
      description: t("value_3_description"),
    },
    {
      icon: Users,
      title: t("value_4_title"),
      description: t("value_4_description"),
    },
  ];

  const timeline = [
    {
      year: "2023",
      title: locale === "ko" ? "아키엠 설립" : "ARKIM Founded",
      description:
        locale === "ko"
          ? "AI 교육 전문 기업 아키엠(ARKIM)을 설립하고, 기업 맞춤형 AI 교육 사업을 시작했습니다."
          : "Founded ARKIM as a specialized AI education company and began customized corporate AI training.",
    },
    {
      year: "2024",
      title:
        locale === "ko"
          ? "교육 프로그램 확장"
          : "Training Program Expansion",
      description:
        locale === "ko"
          ? "개인 교육 과정과 AI 컨설팅 서비스를 추가하고, 교육 프로그램을 대폭 확장했습니다."
          : "Added individual training programs and AI consulting services, significantly expanding our offerings.",
    },
    {
      year: "2025",
      title:
        locale === "ko"
          ? "파트너십 확대"
          : "Partnership Growth",
      description:
        locale === "ko"
          ? "50개 이상의 기업 파트너와 함께하며, 1,000명 이상의 수강생을 배출했습니다."
          : "Partnered with 50+ companies and trained over 1,000 students.",
    },
    {
      year: "2026",
      title:
        locale === "ko"
          ? "글로벌 진출 준비"
          : "Global Expansion Preparation",
      description:
        locale === "ko"
          ? "영어 교육 프로그램을 런칭하고, 글로벌 AI 교육 시장 진출을 준비하고 있습니다."
          : "Launched English training programs and preparing for global AI education market entry.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <SectionWrapper className="py-16 md:py-28">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="secondary" className="mb-4 px-3 py-1 text-sm">
                {t("badge")}
              </Badge>
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground whitespace-pre-line">
                {t("title")}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                {t("description")}
              </p>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Mission & Vision */}
      <SectionWrapper className="py-16 md:py-24 bg-muted/30">
        <MaxWidthWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <AnimationContainer direction="left">
              <div className="p-8 md:p-10 rounded-2xl bg-card border border-border shadow-sm h-full">
                <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="size-7 text-primary" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                  {t("mission_title")}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t("mission_description")}
                </p>
              </div>
            </AnimationContainer>

            <AnimationContainer direction="right">
              <div className="p-8 md:p-10 rounded-2xl bg-card border border-border shadow-sm h-full">
                <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="size-7 text-primary" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                  {t("vision_title")}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t("vision_description")}
                </p>
              </div>
            </AnimationContainer>
          </div>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* Core Values */}
      <SectionWrapper className="py-16 md:py-24">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                {t("value_title")}
              </h2>
            </div>
          </AnimationContainer>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <AnimationContainer key={value.title} delay={index * 0.1}>
                <div className="text-center p-6 md:p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md hover:border-primary/20 transition-all h-full">
                  <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <value.icon className="size-7 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimationContainer>
            ))}
          </div>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* History Timeline */}
      <SectionWrapper className="py-16 md:py-24 bg-muted/30">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                {locale === "ko" ? "아키엠의 발자취" : "Our Journey"}
              </h2>
            </div>
          </AnimationContainer>

          <div className="max-w-3xl mx-auto relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-border" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <AnimationContainer
                  key={item.year}
                  delay={index * 0.15}
                  direction={index % 2 === 0 ? "left" : "right"}
                >
                  <div
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 size-8 rounded-full bg-primary border-4 border-background flex items-center justify-center">
                      <span className="text-[10px] font-bold text-primary-foreground">
                        {item.year.slice(-2)}
                      </span>
                    </div>

                    {/* Content */}
                    <div
                      className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
                        index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"
                      }`}
                    >
                      <span className="text-sm font-bold text-primary">
                        {item.year}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-foreground mt-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </AnimationContainer>
              ))}
            </div>
          </div>
        </MaxWidthWrapper>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="py-16 md:py-24 bg-primary/5">
        <MaxWidthWrapper>
          <AnimationContainer>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground whitespace-pre-line mb-4">
                {tCta("title")}
              </h2>
              <p className="text-muted-foreground mb-8">{tCta("subtitle")}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button className="rounded-full px-8 h-11 text-base">
                    <MessageSquare className="size-4 mr-2" />
                    {tCta("primary")}
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button
                    variant="outline"
                    className="rounded-full px-8 h-11 text-base"
                  >
                    <GraduationCap className="size-4 mr-2" />
                    {tCta("secondary")}
                  </Button>
                </Link>
              </div>
            </div>
          </AnimationContainer>
        </MaxWidthWrapper>
      </SectionWrapper>
    </>
  );
}
