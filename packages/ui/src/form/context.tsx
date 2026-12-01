"use client";

import { createContext, useContext } from "react";
import type {
  DefaultValues,
  FieldErrors,
  FieldValues,
  Path,
  PathValue,
  UseFormReturn,
} from "react-hook-form";
import type { ZodType } from "zod";

export type SetFormValuesOptions = {
  shouldValidate?: boolean;
  shouldDirty?: boolean;
  shouldTouch?: boolean;
};

export type FormStore<TFieldValues extends FieldValues = FieldValues> = {
  /** Underlying react-hook-form instance. */
  form: UseFormReturn<TFieldValues>;
  /** Optional Zod schema used for resolver validation. */
  schema?: ZodType<TFieldValues>;
  /** Programmatically trigger submit (runs validation + onSubmit). */
  submit: () => void;
  /** Patch multiple field values at once. */
  setFormValues: (values: Partial<TFieldValues>, options?: SetFormValuesOptions) => void;
  /** Read current form values. */
  getFormValues: () => TFieldValues;
  /** Reset to defaults or provided values. */
  resetForm: (values?: DefaultValues<TFieldValues> | TFieldValues) => void;
  /** Clear all field / root errors. */
  clearErrors: () => void;
  /** Last submit field errors (if any). */
  submitErrors: FieldErrors<TFieldValues> | null;
  isSubmitting: boolean;
};

const FormStoreContext = createContext<FormStore | null>(null);

export const FormStoreProvider = FormStoreContext.Provider;

/**
 * Access the Form provider store (submit, setFormValues, RHF instance, …).
 * Must be used under `<Form>`.
 */
export const useFormStore = <TFieldValues extends FieldValues = FieldValues>(): FormStore<TFieldValues> => {
  const store = useContext(FormStoreContext);
  if (!store) {
    throw new Error("useFormStore must be used within a <Form> provider");
  }
  return store as FormStore<TFieldValues>;
};

export const setPathValues = <TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  values: Partial<TFieldValues>,
  options?: SetFormValuesOptions
) => {
  (Object.entries(values) as [Path<TFieldValues>, PathValue<TFieldValues, Path<TFieldValues>>][]).forEach(
    ([name, value]) => {
      if (value === undefined) return;
      form.setValue(name, value, {
        shouldValidate: options?.shouldValidate,
        shouldDirty: options?.shouldDirty ?? true,
        shouldTouch: options?.shouldTouch,
      });
    }
  );
};
