"use client";

import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "./lib/cn";
import { resolveResponsiveClasses, type ResponsiveSize, type SizeToken } from "./lib/responsive";

const progressVariants = cva("relative w-full overflow-hidden rounded-full bg-secondary", {
  variants: {
    variant: {
      primary: "[&>div]:bg-primary",
      secondary: "[&>div]:bg-secondary-foreground",
      destructive: "[&>div]:bg-destructive",
      success: "[&>div]:bg-success",
      warning: "[&>div]:bg-warning",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

const progressSizeClasses: Record<SizeToken, string> = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2",
  lg: "h-3",
  xl: "h-4",
};

export type ProgressProps = ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressVariants> & {
    size?: ResponsiveSize;
  };

export const Progress = ({ className, value, variant, size = "md", ...props }: ProgressProps) => (
  <ProgressPrimitive.Root
    className={cn(progressVariants({ variant }), resolveResponsiveClasses(size, progressSizeClasses), className)}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 transition-all"
      style={{ transform: `translateX(-${100 - (value ?? 0)}%)` }}
    />
  </ProgressPrimitive.Root>
);

export { progressVariants };
