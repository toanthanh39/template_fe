"use client";

import { QueryProvider } from "@repo/core/query";
import { ThemeProvider, Toaster, TooltipProvider } from "@repo/ui";
import { NextIntlClientProvider } from "next-intl";
import type { AbstractIntlMessages } from "next-intl";
import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";

type AppProvidersProps = {
  children: ReactNode;
  locale: string;
  messages: AbstractIntlMessages;
};

export const AppProviders = ({ children, locale, messages }: AppProvidersProps) => (
  <NextIntlClientProvider locale={locale} messages={messages}>
    <SessionProvider>
      <ThemeProvider>
        <TooltipProvider>
          <QueryProvider>
            {children}
            <Toaster />
          </QueryProvider>
        </TooltipProvider>
      </ThemeProvider>
    </SessionProvider>
  </NextIntlClientProvider>
);
