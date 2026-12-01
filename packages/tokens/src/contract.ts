export const semanticTokenNames = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "destructive",
  "destructive-foreground",
  "success",
  "success-foreground",
  "warning",
  "warning-foreground",
  "border",
  "input",
  "ring",
  "radius",
] as const;

export type SemanticTokenName = (typeof semanticTokenNames)[number];

/** Viewport breakpoint keys used by responsive props (`size={{ base, md }}`) and Tailwind prefixes. */
export const breakpointNames = ["xs", "sm", "md", "lg", "xl"] as const;

export type BreakpointName = (typeof breakpointNames)[number];

/** CSS custom properties that hold breakpoint pixel values per theme. */
export const breakpointTokenNames = ["bp-xs", "bp-sm", "bp-md", "bp-lg", "bp-xl"] as const;

export type BreakpointTokenName = (typeof breakpointTokenNames)[number];

/** Default semantic breakpoint map (px). Themes may override via `--bp-*`. */
export const defaultBreakpoints = {
  xs: 375,
  sm: 768,
  md: 1024,
  lg: 1440,
  xl: 1920,
} as const satisfies Record<BreakpointName, number>;
