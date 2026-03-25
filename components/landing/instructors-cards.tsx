"use client";

import { AnimationContainer } from "@/components/animation-container";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Instructor } from "@/types/instructor";
import { useLocale } from "next-intl";

interface InstructorCardsProps {
  instructors: Instructor[];
  viewProfileLabel: string;
}

export function InstructorCards({ instructors, viewProfileLabel }: InstructorCardsProps) {
  const locale = useLocale();

  if (instructors.length === 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <AnimationContainer key={i} delay={i * 0.1}>
            <div className="flex flex-col items-center p-8 rounded-2xl bg-card border border-border/50">
              <div className="w-36 h-36 rounded-full bg-muted flex items-center justify-center mb-5">
                <span className="text-2xl font-display font-bold text-muted-foreground">
                  {String.fromCharCode(64 + i)}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {locale === "ko" ? `강사 ${i}` : `Instructor ${i}`}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">AI Expert</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Badge variant="secondary" className="text-xs">AI/ML</Badge>
                <Badge variant="secondary" className="text-xs">Deep Learning</Badge>
              </div>
            </div>
          </AnimationContainer>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {instructors.map((instructor, index) => (
        <AnimationContainer key={instructor.id} delay={index * 0.1}>
          <div className="flex flex-col items-center p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
            <Avatar className="w-36 h-36 mb-5" size="lg">
              {instructor.profile_image_url ? (
                <AvatarImage src={instructor.profile_image_url} alt={locale === "ko" ? instructor.name : instructor.name_en} />
              ) : null}
              <AvatarFallback className="text-2xl font-display font-bold bg-primary/10 text-primary">
                {(locale === "ko" ? instructor.name : instructor.name_en).charAt(0)}
              </AvatarFallback>
            </Avatar>
            <h3 className="font-display text-lg font-semibold text-foreground">
              {locale === "ko" ? instructor.name : instructor.name_en}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground text-center">
              {locale === "ko" ? instructor.title : instructor.title_en}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {instructor.specialties.slice(0, 3).map((specialty) => (
                <Badge key={specialty} variant="secondary" className="text-xs">
                  {specialty}
                </Badge>
              ))}
            </div>
          </div>
        </AnimationContainer>
      ))}
    </div>
  );
}
