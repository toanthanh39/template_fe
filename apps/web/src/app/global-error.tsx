"use client";

type GlobalErrorProps = {
  error: Error;
  reset: () => void;
};

const GlobalError = ({ error, reset }: GlobalErrorProps) => (
  <html lang="en">
    <body>
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
        <p>{error.message}</p>
        <button type="button" onClick={reset}>
          Retry
        </button>
      </main>
    </body>
  </html>
);

export default GlobalError;
