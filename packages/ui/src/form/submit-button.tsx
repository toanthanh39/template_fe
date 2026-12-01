"use client";

import type { ComponentProps } from "react";
import { useFormState } from "react-hook-form";

import { Button } from "../button";

export type SubmitButtonProps = ComponentProps<typeof Button> & {
  /** Label while `isSubmitting` is true. */
  loadingLabel?: string;
};

/** Button that submits the nearest `<Form>` via context (type="submit"). */
export const SubmitButton = ({ children, loadingLabel, disabled, ...props }: SubmitButtonProps) => {
  const { isSubmitting } = useFormState();
  return (
    <Button type="submit" disabled={disabled || isSubmitting} {...props}>
      {isSubmitting && loadingLabel ? loadingLabel : children}
    </Button>
  );
};
