"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Icon } from "@iconify/react";
import { motion } from "motion/react";

const navLinks = [
  { href: "/about" as const, key: "about" as const },
  { href: "/instructors" as const, key: "instructors" as const },
  { href: "/courses" as const, key: "courses" as const },
  { href: "/contact" as const, key: "contact" as const },
];

type NavHref = "/about" | "/instructors" | "/courses" | "/contact";

export function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLocale = () => {
    const nextLocale = locale === "ko" ? "en" : "ko";
    router.replace(pathname as "/", { locale: nextLocale });
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl rounded-full border border-border/50 shadow-sm px-4 py-2 transition-colors duration-300 ${
        scrolled
          ? "backdrop-blur-lg bg-white/90 shadow-md"
          : "backdrop-blur-md bg-white/80"
      }`}
    >
      <nav className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display font-bold text-lg tracking-tight text-foreground">
            ARKIM
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.key}>
              <Link
                href={link.href as NavHref}
                className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted/60"
              >
                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={switchLocale}
            className="text-xs font-semibold rounded-full"
          >
            {t("language")}
          </Button>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t("menu")}
                  />
                }
              >
                <Icon icon="lucide:menu" className="size-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72 p-0">
                <SheetHeader className="border-b border-border/50 px-6 py-4">
                  <SheetTitle>
                    <span className="font-display font-bold text-lg">
                      ARKIM
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 p-4">
                  {navLinks.map((link) => (
                    <SheetClose
                      key={link.key}
                      render={
                        <Link
                          href={link.href as NavHref}
                          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
                          onClick={() => setMobileOpen(false)}
                        />
                      }
                    >
                      {t(link.key)}
                    </SheetClose>
                  ))}
                  <div className="mt-4 border-t border-border/50 pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        switchLocale();
                        setMobileOpen(false);
                      }}
                      className="w-full rounded-full text-xs font-semibold"
                    >
                      {locale === "ko" ? "English" : "한국어"}
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
