import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/core", "@repo/ui", "@repo/tokens"],
  typedRoutes: true,
};

export default withNextIntl(nextConfig);
