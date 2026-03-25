import { getTranslations } from "next-intl/server";
import { getTestimonials } from "@/services/testimonial";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { Badge } from "@/components/ui/badge";
import { TestimonialCards } from "./testimonial-cards";

export async function TestimonialsSection() {
  const t = await getTranslations("testimonials");
  const testimonials = await getTestimonials();

  return (
    <SectionWrapper id="testimonials">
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

        <TestimonialCards testimonials={testimonials} />
      </MaxWidthWrapper>
    </SectionWrapper>
  );
}
