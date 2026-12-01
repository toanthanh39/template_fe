"use client";

import { Button } from "@repo/ui";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

const ErrorPage = ({ error, reset }: ErrorPageProps) => (
  <main className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8">
    <p className="text-destructive">{error.message}</p>
    <Button variant="outline" onClick={reset}>
      Retry
    </Button>
  </main>
);

export default ErrorPage;
