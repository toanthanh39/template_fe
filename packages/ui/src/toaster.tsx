"use client";

import { Toaster as Sonner } from "sonner";
import { useTheme } from "next-themes";

export const Toaster = () => {
  const { theme = "system" } = useTheme();
  return <Sonner theme={theme === "dark" ? "dark" : "light"} />;
};
