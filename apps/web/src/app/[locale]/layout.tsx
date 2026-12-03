import { buildMetadata } from "@repo/core/seo";
import { hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/site-header";
import { env } from "@/env";
import { appTemplate } from "@/template";
import { routing } from "@/i18n/routing";
import { AppProviders } from "../providers";
import "../globals.css";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const generateMetadata = async ({ params }: Pick<LocaleLayoutProps, "params">) => {
  const { locale } = await params;
  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    ...buildMetadata({
      title: appTemplate.title,
      description: appTemplate.description,
      canonical: env.NEXT_PUBLIC_SITE_URL,
      siteName: appTemplate.domain.siteName,
    }),
    other: { language: locale },
  };
};

const LocaleLayout = async ({ children, params }: LocaleLayoutProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <AppProviders locale={locale} messages={messages}>
          <SiteHeader />
          {children}
        </AppProviders>
      </body>
    </html>
  );
};

export default LocaleLayout;
