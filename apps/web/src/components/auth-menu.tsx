"use client";

import { Button, buttonClassName } from "@repo/ui";
import { signOut, useSession } from "next-auth/react";

import { Link } from "@/i18n/navigation";

type AuthMenuProps = {
  signInLabel: string;
  signOutLabel: string;
};

export const AuthMenu = ({ signInLabel, signOutLabel }: AuthMenuProps) => {
  const { data, status } = useSession();
  const email = data?.user?.email;

  if (status === "authenticated" && email) {
    return (
      <div className="flex items-center gap-2">
        <span className="max-w-40 truncate text-sm text-muted-foreground">{email}</span>
        <Button variant="outline" size="sm" onClick={() => signOut({ callbackUrl: "/" })}>
          {signOutLabel}
        </Button>
      </div>
    );
  }

  return (
    <Link className={buttonClassName({ variant: "outline", size: "sm" })} href="/sign-in">
      {signInLabel}
    </Link>
  );
};
