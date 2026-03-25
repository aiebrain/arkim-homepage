"use client";

import { useTranslations } from "next-intl";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

interface ContactInfoProps {
  locale: string;
}

export function ContactInfo({ locale }: ContactInfoProps) {
  const t = useTranslations("contact");

  const contactItems = [
    {
      icon: Mail,
      label: locale === "ko" ? "이메일" : "Email",
      value: t("info_email"),
      href: `mailto:${t("info_email")}`,
    },
    {
      icon: Phone,
      label: locale === "ko" ? "전화" : "Phone",
      value: t("info_phone"),
      href: `tel:${t("info_phone").replace(/-/g, "")}`,
    },
    {
      icon: MapPin,
      label: locale === "ko" ? "주소" : "Address",
      value: t("info_address"),
      href: undefined,
    },
    {
      icon: Clock,
      label: locale === "ko" ? "운영시간" : "Hours",
      value: t("info_hours"),
      href: undefined,
    },
  ];

  return (
    <div className="sticky top-28">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <h3 className="font-display text-lg font-bold text-foreground mb-6">
          {t("info_title")}
        </h3>

        <div className="space-y-6">
          {contactItems.map((item) => (
            <div key={item.label} className="flex gap-4">
              <div className="flex-shrink-0 size-10 rounded-full bg-primary/10 flex items-center justify-center">
                <item.icon className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Map Placeholder */}
      <div className="mt-6 rounded-2xl border border-border bg-muted/50 overflow-hidden h-48 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="size-8 text-primary/40 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            {locale === "ko" ? "서울특별시 강남구" : "Gangnam-gu, Seoul"}
          </p>
        </div>
      </div>
    </div>
  );
}
