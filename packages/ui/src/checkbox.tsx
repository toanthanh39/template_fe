"use client";

import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { cva, type VariantProps } from "class-variance-authority";
import { Check } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "./lib/cn";
import { resolveResponsiveClasses, type ResponsiveSize, type SizeToken } from "./lib/responsive";

const checkboxVariants = cva(
  "peer shrink-0 rounded-sm border shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:text-primary-foreground",
  {
    variants: {
      variant: {
        primary: "border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary",
        secondary: "border-secondary-foreground data-[state=checked]:bg-secondary data-[state=checked]:text-secondary-foreground",
        destructive: "border-destructive data-[state=checked]:bg-destructive data-[state=checked]:border-destructive",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

const checkboxSizeClasses: Record<SizeToken, string> = {
  xs: "h-3.5 w-3.5",
  sm: "h-4 w-4",
  md: "h-4 w-4",
  lg: "h-5 w-5",
  xl: "h-6 w-6",
};

export type CheckboxProps = ComponentProps<typeof CheckboxPrimitive.Root> &
  VariantProps<typeof checkboxVariants> & {
    size?: ResponsiveSize;
  };

export const Checkbox = ({ className, variant, size = "md", ...props }: CheckboxProps) => (
  <CheckboxPrimitive.Root
    className={cn(checkboxVariants({ variant }), resolveResponsiveClasses(size, checkboxSizeClasses), className)}
    {...props}
  >
    <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
      <Check className="h-3.5 w-3.5" aria-hidden />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
);

export { checkboxVariants };
