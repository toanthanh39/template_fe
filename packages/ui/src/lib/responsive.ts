import type { BreakpointName } from "@repo/tokens/contract";

/** Includes `base` (no media query) plus theme semantic breakpoints. */
export const responsiveKeys = ["base", "xs", "sm", "md", "lg", "xl"] as const;

export type ResponsiveKey = (typeof responsiveKeys)[number];

export type SizeToken = "xs" | "sm" | "md" | "lg" | "xl";

export const sizeTokens = ["xs", "sm", "md", "lg", "xl"] as const satisfies readonly SizeToken[];

/**
 * Single token or per-breakpoint map.
 * @example "md"
 * @example {{ base: "sm", md: "lg" }}
 */
export type ResponsiveValue<T> = T | Partial<Record<ResponsiveKey, T>>;

export type ResponsiveSize = ResponsiveValue<SizeToken>;

export const isResponsiveObject = <T>(value: ResponsiveValue<T>): value is Partial<Record<ResponsiveKey, T>> =>
  typeof value === "object" && value !== null;

/**
 * Maps a responsive prop to Tailwind classes.
 * Object values emit prefixed utilities (`md:h-10`); scalars emit base-only classes.
 */
export const resolveResponsiveClasses = <T extends string>(
  value: ResponsiveValue<T> | null | undefined,
  classMap: Record<T, string>
): string => {
  if (value == null) return "";

  if (!isResponsiveObject(value)) {
    return classMap[value] ?? "";
  }

  return responsiveKeys
    .map((key) => {
      const token = value[key];
      if (token == null) return "";
      const classes = classMap[token];
      if (!classes) return "";
      if (key === "base") return classes;
      return classes
        .split(/\s+/)
        .filter(Boolean)
        .map((cls) => `${key}:${cls}`)
        .join(" ");
    })
    .filter(Boolean)
    .join(" ");
};

export type { BreakpointName };
