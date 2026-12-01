import { Card, CardContent, CardHeader, CardTitle, buttonVariants } from "@repo/ui";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

const HomePage = async () => {
  const t = await getTranslations("common");

  return (
    <main className="mx-auto flex min-h-[calc(100vh-57px)] max-w-3xl flex-col gap-6 p-8">
      <div>
        <h1 className="text-3xl font-semibold">{t("appName")}</h1>
        <p className="mt-2 text-muted-foreground">{t("tagline")}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{t("startHere")}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Link className={buttonVariants()} href="/posts">
            {t("samplePosts")}
          </Link>
          <Link className={buttonVariants({ variant: "outline" })} href="/dev/ui">
            {t("uiKit")}
          </Link>
        </CardContent>
      </Card>
    </main>
  );
};

export default HomePage;
