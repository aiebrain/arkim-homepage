"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";

export function CTASection() {
  const t = useTranslations("cta");

  return (
    <section className="py-24 md:py-32 bg-gradient-to-r from-primary via-primary/90 to-accent">
      <MaxWidthWrapper>
        <AnimationContainer>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary-foreground leading-[1.2] whitespace-pre-line">
              {t("title")}
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed">
              {t("subtitle")}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="rounded-full px-8 h-12 text-base bg-white text-primary hover:bg-white/90 border-0"
                render={<Link href="/contact" />}
              >
                {t("primary")}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 h-12 text-base border-white/40 text-primary-foreground bg-transparent hover:bg-white/10 hover:text-primary-foreground"
                render={<Link href="/courses" />}
              >
                {t("secondary")}
              </Button>
            </div>
          </div>
        </AnimationContainer>
      </MaxWidthWrapper>
    </section>
  );
}
