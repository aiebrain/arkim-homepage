import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Icon } from "@iconify/react";

export async function Footer() {
  const t = await getTranslations("footer");

  const educationLinks = [
    { href: "/courses" as const, label: t("corporate_training") },
    { href: "/courses" as const, label: t("individual_training") },
    { href: "/courses" as const, label: t("consulting") },
  ];

  const companyLinks = [
    { href: "/about" as const, label: t("about") },
    { href: "/instructors" as const, label: t("instructors") },
    { href: "/contact" as const, label: t("contact") },
  ];

  const supportLinks = [
    { href: "#" as string, label: t("terms") },
    { href: "#" as string, label: t("privacy") },
  ];

  const socialLinks = [
    { icon: "lucide:linkedin", href: "#", label: "LinkedIn" },
    { icon: "lucide:youtube", href: "#", label: "YouTube" },
    { icon: "lucide:instagram", href: "#", label: "Instagram" },
    { icon: "lucide:twitter", href: "#", label: "X (Twitter)" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t border-border/50">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              {t("company_name")}
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("company_description")}
            </p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a
                href="mailto:contact@arkim.co.kr"
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Icon icon="lucide:mail" className="size-4 shrink-0" />
                contact@arkim.co.kr
              </a>
              <a
                href="tel:0212345678"
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Icon icon="lucide:phone" className="size-4 shrink-0" />
                02-1234-5678
              </a>
            </div>
            <div className="flex items-center gap-3 mt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="flex items-center justify-center size-9 rounded-full bg-muted hover:bg-muted-foreground/10 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon icon={link.icon} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Education */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-foreground">
              {t("education")}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {educationLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-foreground">
              {t("company")}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-foreground">
              {t("support")}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/50">
        <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            {t("copyright", { year: currentYear })}
          </p>
          <p className="text-xs text-muted-foreground">
            {t("address")}
          </p>
        </div>
      </div>
    </footer>
  );
}
