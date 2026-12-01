import { buttonClassName } from "@repo/ui";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

import { AuthMenu } from "./auth-menu";
import { LocaleSwitcher } from "./locale-switcher";

export const SiteHeader = async () => {
  const t = await getTranslations("common");

  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 p-4">
        <Link href="/" className="font-semibold text-foreground">
          {t("appName")}
        </Link>
        <nav className="flex items-center gap-2" aria-label="Main">
          <Link className={buttonClassName({ variant: "ghost", size: "sm" })} href="/posts">
            {t("posts")}
          </Link>
          <Link className={buttonClassName({ variant: "ghost", size: "sm" })} href="/dev/ui">
            {t("uiKit")}
          </Link>
          <AuthMenu signInLabel={t("signIn")} signOutLabel={t("signOut")} />
          <LocaleSwitcher label={t("language")} />
        </nav>
      </div>
    </header>
  );
};
