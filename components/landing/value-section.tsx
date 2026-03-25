"use client";

import { useTranslations } from "next-intl";
import { Icon } from "@iconify/react";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";
import { Badge } from "@/components/ui/badge";

const valueItems = [
  {
    titleKey: "item_1_title",
    descKey: "item_1_description",
    icon: "solar:document-text-bold-duotone",
  },
  {
    titleKey: "item_2_title",
    descKey: "item_2_description",
    icon: "solar:user-speak-bold-duotone",
  },
  {
    titleKey: "item_3_title",
    descKey: "item_3_description",
    icon: "solar:laptop-bold-duotone",
  },
  {
    titleKey: "item_4_title",
    descKey: "item_4_description",
    icon: "solar:shield-check-bold-duotone",
  },
  {
    titleKey: "item_5_title",
    descKey: "item_5_description",
    icon: "solar:chart-bold-duotone",
  },
  {
    titleKey: "item_6_title",
    descKey: "item_6_description",
    icon: "solar:wallet-money-bold-duotone",
  },
];

export function ValueSection() {
  const t = useTranslations("value");

  return (
    <SectionWrapper id="value">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {valueItems.map((item, index) => (
            <AnimationContainer key={item.titleKey} delay={index * 0.1}>
              <div className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6 group-hover:bg-primary/15 transition-colors">
                  <Icon icon={item.icon} className="size-7" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {t(item.titleKey as any)}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t(item.descKey as any)}
                </p>
              </div>
            </AnimationContainer>
          ))}
        </div>
      </MaxWidthWrapper>
    </SectionWrapper>
  );
}
