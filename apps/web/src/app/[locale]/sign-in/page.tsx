import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { SignInForm } from "./sign-in-form";

type SignInPageProps = {
  params: Promise<{ locale: string }>;
};

const SignInPage = async ({ params }: SignInPageProps) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 p-8">
      <Card>
        <CardHeader>
          <CardTitle>{t("signIn")}</CardTitle>
        </CardHeader>
        <CardContent>
          <SignInForm
            copy={{
              email: t("email"),
              password: t("password"),
              submit: t("signIn"),
              submitting: t("signingIn"),
              invalid: t("invalidCredentials"),
              check: t("checkToken"),
              checking: t("checkingToken"),
              tokenOn: t("tokenOn"),
              tokenOff: t("tokenOff"),
            }}
          />
        </CardContent>
      </Card>
    </main>
  );
};

export default SignInPage;
