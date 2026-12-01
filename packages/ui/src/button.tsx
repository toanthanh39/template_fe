import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";

import { cn } from "./lib/cn";
import { resolveResponsiveClasses, type ResponsiveSize, type SizeToken } from "./lib/responsive";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:opacity-90",
        secondary: "bg-secondary text-secondary-foreground hover:opacity-90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        destructive: "bg-destructive text-destructive-foreground hover:opacity-90",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

const buttonSizeClasses: Record<SizeToken, string> = {
  xs: "h-7 px-2 text-xs",
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-6 text-base",
  xl: "h-12 px-8 text-base",
};

const buttonIconSizeClasses: Record<SizeToken, string> = {
  xs: "h-7 w-7",
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-11 w-11",
  xl: "h-12 w-12",
};

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "size"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** Scalar size or responsive map, e.g. `{ base: "sm", md: "lg" }`. */
    size?: ResponsiveSize;
    /** Square icon button; uses icon size map instead of padding sizes. */
    icon?: boolean;
  };

export const Button = ({
  className,
  variant,
  size = "md",
  type = "button",
  asChild = false,
  icon = false,
  ...props
}: ButtonProps) => {
  const sizeClasses = resolveResponsiveClasses(size, icon ? buttonIconSizeClasses : buttonSizeClasses);
  const classNames = cn(buttonVariants({ variant }), sizeClasses, className);

  if (asChild) {
    return <Slot className={classNames} {...props} />;
  }

  return <button type={type} className={classNames} {...props} />;
};

/** Compose variant + responsive size classes (for `asChild` / Link styling). */
export const buttonClassName = ({
  variant,
  size = "md",
  icon = false,
  className,
}: Pick<ButtonProps, "variant" | "size" | "icon" | "className">) =>
  cn(buttonVariants({ variant }), resolveResponsiveClasses(size, icon ? buttonIconSizeClasses : buttonSizeClasses), className);

export { buttonVariants, buttonSizeClasses };
