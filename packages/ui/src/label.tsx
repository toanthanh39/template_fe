"use client";

import * as LabelPrimitive from "@radix-ui/react-label";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "./lib/cn";
import { resolveResponsiveClasses, type ResponsiveSize, type SizeToken } from "./lib/responsive";

const labelVariants = cva("font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70", {
  variants: {
    variant: {
      primary: "text-foreground",
      secondary: "text-muted-foreground",
      destructive: "text-destructive",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

const labelSizeClasses: Record<SizeToken, string> = {
  xs: "text-xs",
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
  xl: "text-base",
};

export type LabelProps = ComponentProps<typeof LabelPrimitive.Root> &
  VariantProps<typeof labelVariants> & {
    size?: ResponsiveSize;
  };

export const Label = ({ className, variant, size = "md", ...props }: LabelProps) => (
  <LabelPrimitive.Root
    className={cn(labelVariants({ variant }), resolveResponsiveClasses(size, labelSizeClasses), className)}
    {...props}
  />
);

export { labelVariants };
