"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  FormProvider,
  useForm,
  type DefaultValues,
  type FieldErrors,
  type FieldValues,
  type SubmitErrorHandler,
  type SubmitHandler,
  type UseFormProps,
} from "react-hook-form";
import type { ZodType } from "zod";

import { cn } from "../lib/cn";
import { FormStoreProvider, setPathValues, type FormStore, type SetFormValuesOptions } from "./context";

export type FormProps<TFieldValues extends FieldValues> = {
  schema?: ZodType<TFieldValues>;
  defaultValues?: DefaultValues<TFieldValues>;
  values?: TFieldValues;
  onSubmit: SubmitHandler<TFieldValues>;
  onSubmitError?: SubmitErrorHandler<TFieldValues>;
  children: ReactNode;
  className?: string;
  id?: string;
  /** Extra react-hook-form options (mode, reValidateMode, …). */
  formOptions?: Omit<UseFormProps<TFieldValues>, "defaultValues" | "values" | "resolver">;
};

export const Form = <TFieldValues extends FieldValues>({
  schema,
  defaultValues,
  values,
  onSubmit,
  onSubmitError,
  children,
  className,
  id,
  formOptions,
}: FormProps<TFieldValues>) => {
  const [submitErrors, setSubmitErrors] = useState<FieldErrors<TFieldValues> | null>(null);

  const form = useForm<TFieldValues>({
    ...formOptions,
    defaultValues,
    values,
    ...(schema
      ? {
          // zod v4 + RHF resolver generics are stricter than our Form schema prop
          resolver: zodResolver(schema as never),
        }
      : {}),
  } as UseFormProps<TFieldValues>);

  const handleValid = useCallback<SubmitHandler<TFieldValues>>(
    async (data, event) => {
      setSubmitErrors(null);
      await onSubmit(data, event);
    },
    [onSubmit]
  );

  const handleInvalid = useCallback<SubmitErrorHandler<TFieldValues>>(
    (errors, event) => {
      setSubmitErrors(errors);
      onSubmitError?.(errors, event);
    },
    [onSubmitError]
  );

  const submit = useCallback(() => {
    void form.handleSubmit(handleValid, handleInvalid)();
  }, [form, handleValid, handleInvalid]);

  const setFormValues = useCallback(
    (next: Partial<TFieldValues>, options?: SetFormValuesOptions) => {
      setPathValues(form, next, options);
    },
    [form]
  );

  const getFormValues = useCallback(() => form.getValues(), [form]);

  const resetForm = useCallback(
    (next?: DefaultValues<TFieldValues> | TFieldValues) => {
      form.reset(next);
      setSubmitErrors(null);
    },
    [form]
  );

  const clearErrors = useCallback(() => {
    form.clearErrors();
    setSubmitErrors(null);
  }, [form]);

  const store = useMemo<FormStore<TFieldValues>>(
    () => ({
      form,
      schema,
      submit,
      setFormValues,
      getFormValues,
      resetForm,
      clearErrors,
      submitErrors,
      isSubmitting: form.formState.isSubmitting,
    }),
    [form, schema, submit, setFormValues, getFormValues, resetForm, clearErrors, submitErrors]
  );

  const handleNativeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    void form.handleSubmit(handleValid, handleInvalid)(event);
  };

  return (
    <FormProvider {...form}>
      <FormStoreProvider value={store as FormStore}>
        <form id={id} className={cn("flex flex-col gap-4", className)} onSubmit={handleNativeSubmit} noValidate>
          {children}
        </form>
      </FormStoreProvider>
    </FormProvider>
  );
};
