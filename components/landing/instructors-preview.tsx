import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getFeaturedInstructors } from "@/services/instructor";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { InstructorCards } from "./instructors-cards";

export async function InstructorsPreview() {
  const t = await getTranslations("instructors");
  const instructors = await getFeaturedInstructors();

  return (
    <SectionWrapper id="instructors" className="bg-secondary/30">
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

        <InstructorCards instructors={instructors} viewProfileLabel={t("view_profile")} />

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-8 h-11"
            render={<Link href="/instructors" />}
          >
            {t("all")}
          </Button>
        </div>
      </MaxWidthWrapper>
    </SectionWrapper>
  );
}
