"use client";

import { Icon as IconifyIcon, type IconProps as IconifyIconProps } from "@iconify/react";
import { cn } from "@/lib/utils";

interface IconProps extends Omit<IconifyIconProps, "ref"> {
  className?: string;
}

export function Icon({ className, ...props }: IconProps) {
  return (
    <IconifyIcon
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}
