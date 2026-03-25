"use client";

import { AnimationContainer } from "@/components/animation-container";
import type { Partner } from "@/types/testimonial";

interface PartnerGridProps {
  partners: Partner[];
}

const placeholderPartners = [
  { id: "p1", name: "삼성전자", logo_url: "", website_url: "", display_order: 1 },
  { id: "p2", name: "현대자동차", logo_url: "", website_url: "", display_order: 2 },
  { id: "p3", name: "SK하이닉스", logo_url: "", website_url: "", display_order: 3 },
  { id: "p4", name: "LG전자", logo_url: "", website_url: "", display_order: 4 },
  { id: "p5", name: "네이버", logo_url: "", website_url: "", display_order: 5 },
  { id: "p6", name: "카카오", logo_url: "", website_url: "", display_order: 6 },
  { id: "p7", name: "쿠팡", logo_url: "", website_url: "", display_order: 7 },
  { id: "p8", name: "배달의민족", logo_url: "", website_url: "", display_order: 8 },
];

export function PartnerGrid({ partners }: PartnerGridProps) {
  const items = partners.length > 0 ? partners : placeholderPartners;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {items.map((partner, index) => (
        <AnimationContainer key={partner.id} delay={index * 0.05}>
          <div className="group flex items-center justify-center h-24 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-md transition-all duration-300 px-6">
            {partner.logo_url ? (
              <img
                src={partner.logo_url}
                alt={partner.name}
                className="max-h-10 max-w-[140px] object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
              />
            ) : (
              <span className="font-display text-lg font-semibold text-muted-foreground/50 group-hover:text-foreground transition-colors duration-300">
                {partner.name}
              </span>
            )}
          </div>
        </AnimationContainer>
      ))}
    </div>
  );
}
