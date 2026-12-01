"use client";

import * as AvatarPrimitive from "@radix-ui/react-avatar";
import type { ComponentProps } from "react";

import { cn } from "./lib/cn";
import { resolveResponsiveClasses, type ResponsiveSize, type SizeToken } from "./lib/responsive";

const avatarSizeClasses: Record<SizeToken, string> = {
  xs: "h-6 w-6",
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
  xl: "h-16 w-16",
};

export type AvatarProps = ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: ResponsiveSize;
};

export const Avatar = ({ className, size = "md", ...props }: AvatarProps) => (
  <AvatarPrimitive.Root
    className={cn(
      "relative flex shrink-0 overflow-hidden rounded-full",
      resolveResponsiveClasses(size, avatarSizeClasses),
      className
    )}
    {...props}
  />
);

export const AvatarImage = ({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Image>) => (
  <AvatarPrimitive.Image className={cn("aspect-square h-full w-full", className)} {...props} />
);

export const AvatarFallback = ({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Fallback>) => (
  <AvatarPrimitive.Fallback
    className={cn("flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground", className)}
    {...props}
  />
);
