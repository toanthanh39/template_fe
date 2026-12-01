"use client";

import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "./lib/cn";
import { resolveResponsiveClasses, type ResponsiveSize, type SizeToken } from "./lib/responsive";

const switchVariants = cva(
  "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=unchecked]:bg-input",
  {
    variants: {
      variant: {
        primary: "data-[state=checked]:bg-primary",
        secondary: "data-[state=checked]:bg-secondary",
        destructive: "data-[state=checked]:bg-destructive",
        success: "data-[state=checked]:bg-success",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

const switchSizeClasses: Record<SizeToken, string> = {
  xs: "h-4 w-7",
  sm: "h-5 w-9",
  md: "h-6 w-11",
  lg: "h-7 w-12",
  xl: "h-8 w-14",
};

const switchThumbSizeClasses: Record<SizeToken, string> = {
  xs: "h-3 w-3 data-[state=checked]:translate-x-3",
  sm: "h-4 w-4 data-[state=checked]:translate-x-4",
  md: "h-5 w-5 data-[state=checked]:translate-x-5",
  lg: "h-6 w-6 data-[state=checked]:translate-x-5",
  xl: "h-7 w-7 data-[state=checked]:translate-x-6",
};

export type SwitchProps = Omit<ComponentProps<typeof SwitchPrimitive.Root>, "size"> &
  VariantProps<typeof switchVariants> & {
    size?: ResponsiveSize;
  };

export const Switch = ({ className, variant, size = "md", ...props }: SwitchProps) => (
  <SwitchPrimitive.Root
    className={cn(switchVariants({ variant }), resolveResponsiveClasses(size, switchSizeClasses), className)}
    {...props}
  >
    <SwitchPrimitive.Thumb
      className={cn(
        "pointer-events-none block rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=unchecked]:translate-x-0",
        resolveResponsiveClasses(size, switchThumbSizeClasses)
      )}
    />
  </SwitchPrimitive.Root>
);

export { switchVariants };
