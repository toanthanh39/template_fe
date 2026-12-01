"use client";

import { createHttp } from "@repo/core/http";
import {
  Alert,
  AlertDescription,
  Button,
  Form,
  PasswordField,
  SubmitButton,
  TextField,
  useFormStore,
} from "@repo/ui";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { z } from "zod";

import { sessionAuthProvider } from "@/lib/session-auth";

type SignInCopy = {
  email: string;
  password: string;
  submit: string;
  submitting: string;
  invalid: string;
  check: string;
  checking: string;
  tokenOn: string;
  tokenOff: string;
};

type SignInFormProps = {
  copy: SignInCopy;
};

type ProbeResult = {
  hasToken: boolean;
  authorization: string | null;
};

const signInSchema = z.object({
  email: z.email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

type SignInValues = z.infer<typeof signInSchema>;

export const SignInForm = ({ copy }: SignInFormProps) => {
  const [error, setError] = useState<string | null>(null);
  const [probe, setProbe] = useState<ProbeResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const handleSubmit = async (values: SignInValues) => {
    setError(null);
    setProbe(null);
    const result = await signIn("credentials", { ...values, redirect: false });
    if (!result || result.error) {
      setError(copy.invalid);
    }
  };

  const handleCheckToken = async () => {
    setIsChecking(true);
    const http = createHttp({
      baseUrl: window.location.origin,
      getAuth: sessionAuthProvider,
    });
    const result = await http.get<ProbeResult>("/api/debug-auth");
    setProbe(result);
    setIsChecking(false);
  };

  return (
    <Form
      schema={signInSchema}
      defaultValues={{ email: "", password: "" }}
      onSubmit={handleSubmit}
      className="flex flex-col gap-3"
    >
      <SignInFields copy={copy} />
      {error ? (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
      <SubmitButton loadingLabel={copy.submitting}>{copy.submit}</SubmitButton>
      <Button type="button" variant="outline" onClick={handleCheckToken} disabled={isChecking}>
        {isChecking ? copy.checking : copy.check}
      </Button>
      {probe ? (
        <p className="text-sm text-muted-foreground">
          {probe.hasToken ? copy.tokenOn : copy.tokenOff}
          {probe.authorization ? ` ${probe.authorization}` : ""}
        </p>
      ) : null}
    </Form>
  );
};

const SignInFields = ({ copy }: { copy: SignInCopy }) => {
  const { form } = useFormStore<SignInValues>();

  return (
    <>
      <TextField
        control={form.control}
        name="email"
        type="email"
        label={copy.email}
        autoComplete="email"
        size={{ base: "md", lg: "lg" }}
      />
      <PasswordField
        control={form.control}
        name="password"
        label={copy.password}
        size={{ base: "md", lg: "lg" }}
      />
    </>
  );
};
