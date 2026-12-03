import templateJson from "../template.json";

export type TemplateEnvVar = {
  description: string;
  public: boolean;
  required: boolean;
  default?: string;
};

export type AppTemplate = {
  name: string;
  title: string;
  description: string;
  domain: {
    siteName: string;
    locales: string[];
    defaultLocale: string;
    sampleFeature: string;
  };
  env: Record<string, TemplateEnvVar>;
};

/** Project contract. Defaults for env and domain live in `apps/web/template.json`. */
export const appTemplate = templateJson as AppTemplate;

export const templateEnvDefault = (key: string): string | undefined => appTemplate.env[key]?.default;
