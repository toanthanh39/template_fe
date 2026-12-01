import { getTranslations } from "next-intl/server";

const NotFound = async () => {
  const t = await getTranslations("common");
  return (
    <main className="flex min-h-[50vh] items-center justify-center p-8">
      <p className="text-muted-foreground">{t("notFound")}</p>
    </main>
  );
};

export default NotFound;
