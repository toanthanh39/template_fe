import { getTranslations, setRequestLocale } from "next-intl/server";

import { DevUiKit } from "./dev-ui-kit";

type DevUiPageProps = {
  params: Promise<{ locale: string }>;
};

const DevUiPage = async ({ params }: DevUiPageProps) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");

  return (
    <DevUiKit
      copy={{
        uiKit: t("uiKit"),
        light: t("light"),
        dark: t("dark"),
        tabsLabel: t("tabsLabel"),
        tabOne: t("tabOne"),
        tabTwo: t("tabTwo"),
        openDialog: t("openDialog"),
        dialogTitle: t("dialogTitle"),
        dialogDescription: t("dialogDescription"),
        dropdownLabel: t("dropdownLabel"),
        title: t("title"),
        body: t("body"),
        checkboxLabel: t("checkboxLabel"),
      }}
    />
  );
};

export default DevUiPage;
