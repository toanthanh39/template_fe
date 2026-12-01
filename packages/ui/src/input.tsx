import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "./lib/cn";
import { resolveResponsiveClasses, type ResponsiveSize, type SizeToken } from "./lib/responsive";

const inputVariants = cva(
  "flex w-full rounded-md border bg-background text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "border-input",
        secondary: "border-transparent bg-secondary",
        ghost: "border-transparent bg-transparent shadow-none",
        destructive: "border-destructive focus-visible:ring-destructive",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

const inputSizeClasses: Record<SizeToken, string> = {
  xs: "h-7 px-2 text-xs",
  sm: "h-8 px-2.5 text-sm",
  md: "h-10 px-3 text-sm",
  lg: "h-11 px-4 text-base",
  xl: "h-12 px-4 text-base",
};

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> &
  VariantProps<typeof inputVariants> & {
    size?: ResponsiveSize;
  };

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size = "md", type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(inputVariants({ variant }), resolveResponsiveClasses(size, inputSizeClasses), className)}
      {...props}
    />
  )
);

Input.displayName = "Input";

export { inputVariants, inputSizeClasses };
