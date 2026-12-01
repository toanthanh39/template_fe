import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn } from "./lib/cn";
import { resolveResponsiveClasses, type ResponsiveSize, type SizeToken } from "./lib/responsive";

const textareaVariants = cva(
  "flex w-full rounded-md border bg-background text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "border-input",
        secondary: "border-transparent bg-secondary",
        ghost: "border-transparent bg-transparent",
        destructive: "border-destructive focus-visible:ring-destructive",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

const textareaSizeClasses: Record<SizeToken, string> = {
  xs: "min-h-16 px-2 py-1.5 text-xs",
  sm: "min-h-20 px-2.5 py-2 text-sm",
  md: "min-h-24 px-3 py-2 text-sm",
  lg: "min-h-28 px-4 py-3 text-base",
  xl: "min-h-32 px-4 py-3 text-base",
};

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> &
  VariantProps<typeof textareaVariants> & {
    size?: ResponsiveSize;
  };

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant, size = "md", ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(textareaVariants({ variant }), resolveResponsiveClasses(size, textareaSizeClasses), className)}
      {...props}
    />
  )
);

Textarea.displayName = "Textarea";

export { textareaVariants, textareaSizeClasses };
