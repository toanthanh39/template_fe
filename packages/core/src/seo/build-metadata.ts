import type { Metadata } from "next";

type BuildMetadataInput = {
  title: string;
  description?: string;
  canonical?: string;
  siteName?: string;
};

export const buildMetadata = ({ title, description, canonical, siteName }: BuildMetadataInput): Metadata => ({
  title,
  description,
  alternates: canonical ? { canonical } : undefined,
  openGraph: {
    title,
    description,
    url: canonical,
    siteName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
});
