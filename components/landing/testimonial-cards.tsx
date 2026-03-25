"use client";

import { AnimationContainer } from "@/components/animation-container";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Icon } from "@iconify/react";
import { useLocale } from "next-intl";
import type { Testimonial } from "@/types/testimonial";

interface TestimonialCardsProps {
  testimonials: Testimonial[];
}

const placeholderTestimonials = [
  {
    id: "p1",
    name: "김민수",
    company: "삼성전자",
    role: "AI팀 리더",
    content: "아키엠의 기업교육을 통해 팀원들의 AI 역량이 크게 향상되었습니다. 실무에 바로 적용할 수 있는 실습 위주의 교육이 인상적이었습니다.",
    content_en: "Through ARKIM's corporate training, our team's AI capabilities improved significantly. The hands-on, practice-oriented education that can be applied directly to work was impressive.",
    avatar_url: "",
  },
  {
    id: "p2",
    name: "이서연",
    company: "현대자동차",
    role: "데이터 분석가",
    content: "체계적인 커리큘럼과 전문 강사진 덕분에 머신러닝에 대한 깊은 이해를 얻을 수 있었습니다. 실무 프로젝트를 함께 진행할 수 있어서 좋았습니다.",
    content_en: "Thanks to the systematic curriculum and expert instructors, I gained a deep understanding of machine learning. It was great to work on real-world projects together.",
    avatar_url: "",
  },
  {
    id: "p3",
    name: "박준혁",
    company: "SK하이닉스",
    role: "팀장",
    content: "맞춤형 교육 설계가 우리 회사의 니즈에 정확히 맞았습니다. 교육 후 팀의 생산성이 30% 이상 향상되었고, 사후 지원도 훌륭합니다.",
    content_en: "The customized training design exactly met our company's needs. After training, team productivity improved by over 30%, and the post-training support is excellent.",
    avatar_url: "",
  },
];

export function TestimonialCards({ testimonials }: TestimonialCardsProps) {
  const locale = useLocale();
  const items = testimonials.length > 0 ? testimonials : placeholderTestimonials;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((testimonial, index) => (
        <AnimationContainer key={testimonial.id} delay={index * 0.15}>
          <div className="relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
            <Icon
              icon="solar:quote-up-square-bold-duotone"
              className="size-10 text-primary/20 mb-4"
            />
            <p className="text-foreground/80 leading-relaxed flex-1">
              {locale === "ko" ? testimonial.content : testimonial.content_en}
            </p>
            <div className="mt-6 flex items-center gap-4 pt-6 border-t border-border/50">
              <Avatar size="lg" className="w-12 h-12">
                {testimonial.avatar_url ? (
                  <AvatarImage src={testimonial.avatar_url} alt={testimonial.name} />
                ) : null}
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {testimonial.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.company} &middot; {testimonial.role}
                </p>
              </div>
            </div>
          </div>
        </AnimationContainer>
      ))}
    </div>
  );
}
