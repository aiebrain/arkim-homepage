"use client";

import { motion, type Variant } from "motion/react";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

interface AnimationContainerProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  once?: boolean;
  duration?: number;
}

const directionMap: Record<
  string,
  { x?: number; y?: number }
> = {
  up: { y: 1 },
  down: { y: -1 },
  left: { x: 1 },
  right: { x: -1 },
  none: {},
};

export function AnimationContainer({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 30,
  once = true,
  duration = 0.5,
}: AnimationContainerProps) {
  const { ref, inView } = useInView({
    triggerOnce: once,
    threshold: 0.1,
  });

  const dirMultiplier = directionMap[direction];
  const initialOffset: { x?: number; y?: number } = {};

  if (dirMultiplier.x !== undefined) {
    initialOffset.x = dirMultiplier.x * distance;
  }
  if (dirMultiplier.y !== undefined) {
    initialOffset.y = dirMultiplier.y * distance;
  }

  const hidden: Variant = {
    opacity: 0,
    ...initialOffset,
  };

  const visible: Variant = {
    opacity: 1,
    x: 0,
    y: 0,
  };

  return (
    <motion.div
      ref={ref}
      initial={hidden}
      animate={inView ? visible : hidden}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay,
        duration,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
