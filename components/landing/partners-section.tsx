import { getTranslations } from "next-intl/server";
import { getPartners } from "@/services/testimonial";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { Badge } from "@/components/ui/badge";
import { PartnerGrid } from "./partner-grid";

export async function PartnersSection() {
  const t = await getTranslations("partners");
  const partners = await getPartners();

  return (
    <SectionWrapper id="partners" className="bg-secondary/30">
      <MaxWidthWrapper>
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

        <PartnerGrid partners={partners} />
      </MaxWidthWrapper>
    </SectionWrapper>
  );
}
