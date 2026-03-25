"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { motion } from "motion/react";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-background via-secondary/40 to-accent/10">
      {/* Decorative floating orbs */}
      <motion.div
        className="absolute top-20 right-[15%] w-72 h-72 rounded-full bg-primary/5 blur-3xl"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-32 left-[10%] w-96 h-96 rounded-full bg-accent/10 blur-3xl"
        animate={{
          y: [0, 20, 0],
          scale: [1, 0.95, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/3 blur-3xl"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Small floating shapes */}
      <motion.div
        className="absolute top-[30%] right-[25%] w-4 h-4 rounded-full bg-primary/20"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-[35%] left-[20%] w-3 h-3 rounded-full bg-accent/30"
        animate={{
          y: [0, 15, 0],
          x: [0, -8, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <MaxWidthWrapper className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-medium mb-8">
              {t("badge")}
            </Badge>
          </motion.div>

          <motion.h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.15] whitespace-pre-line"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {t("title")}
          </motion.h1>

          <motion.p
            className="mt-6 md:mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl whitespace-pre-line"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {t("subtitle")}
          </motion.p>

          <motion.div
            className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            <Button
              size="lg"
              className="rounded-full px-8 h-12 text-base bg-primary text-primary-foreground hover:bg-primary/90"
              render={<Link href="/courses" />}
            >
              {t("cta_primary")}
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 h-12 text-base"
              render={<Link href="/contact" />}
            >
              {t("cta_secondary")}
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl md:text-4xl font-bold text-primary">500+</span>
              <span className="mt-1 text-sm text-muted-foreground">{t("stats_students")}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl md:text-4xl font-bold text-primary">50+</span>
              <span className="mt-1 text-sm text-muted-foreground">{t("stats_companies")}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl md:text-4xl font-bold text-primary">30+</span>
              <span className="mt-1 text-sm text-muted-foreground">{t("stats_courses")}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl md:text-4xl font-bold text-primary">98%</span>
              <span className="mt-1 text-sm text-muted-foreground">{t("stats_satisfaction")}</span>
            </div>
          </motion.div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
