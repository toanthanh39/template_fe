"use client";

import type { ComponentProps, ReactNode } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

import { Checkbox } from "../checkbox";
import { Input, type InputProps } from "../input";
import { type ResponsiveSize } from "../lib/responsive";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";
import { Switch } from "../switch";
import { Textarea, type TextareaProps } from "../textarea";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form-field";

type FieldBaseProps<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues>> = {
  control: Control<TFieldValues>;
  name: TName;
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
  size?: ResponsiveSize;
};

export type TextFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldBaseProps<TFieldValues, TName> &
  Omit<InputProps, "name" | "defaultValue" | "size"> & {
    type?: "text" | "email" | "url" | "tel" | "search";
  };

export const TextField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  className,
  size,
  type = "text",
  ...inputProps
}: TextFieldProps<TFieldValues, TName>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className={className}>
        {label ? <FormLabel size={size}>{label}</FormLabel> : null}
        <FormControl>
          <Input type={type} size={size} {...inputProps} {...field} value={field.value ?? ""} />
        </FormControl>
        {description ? <FormDescription>{description}</FormDescription> : null}
        <FormMessage />
      </FormItem>
    )}
  />
);

export type PasswordFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldBaseProps<TFieldValues, TName> & Omit<InputProps, "name" | "defaultValue" | "type" | "size">;

export const PasswordField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  className,
  size,
  ...inputProps
}: PasswordFieldProps<TFieldValues, TName>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className={className}>
        {label ? <FormLabel size={size}>{label}</FormLabel> : null}
        <FormControl>
          <Input type="password" autoComplete="current-password" size={size} {...inputProps} {...field} value={field.value ?? ""} />
        </FormControl>
        {description ? <FormDescription>{description}</FormDescription> : null}
        <FormMessage />
      </FormItem>
    )}
  />
);

export type NumberFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldBaseProps<TFieldValues, TName> &
  Omit<InputProps, "name" | "defaultValue" | "type" | "size" | "onChange"> & {
    /** When true, empty input becomes `undefined` instead of `NaN`. */
    emptyAsUndefined?: boolean;
  };

export const NumberField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  className,
  size,
  emptyAsUndefined = true,
  ...inputProps
}: NumberFieldProps<TFieldValues, TName>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className={className}>
        {label ? <FormLabel size={size}>{label}</FormLabel> : null}
        <FormControl>
          <Input
            type="number"
            size={size}
            {...inputProps}
            name={field.name}
            ref={field.ref}
            onBlur={field.onBlur}
            value={field.value ?? ""}
            onChange={(event) => {
              const raw = event.target.value;
              if (raw === "" && emptyAsUndefined) {
                field.onChange(undefined);
                return;
              }
              field.onChange(event.target.valueAsNumber);
            }}
          />
        </FormControl>
        {description ? <FormDescription>{description}</FormDescription> : null}
        <FormMessage />
      </FormItem>
    )}
  />
);

export type TextareaFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldBaseProps<TFieldValues, TName> & Omit<TextareaProps, "name" | "defaultValue" | "size">;

export const TextareaField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  className,
  size,
  ...textareaProps
}: TextareaFieldProps<TFieldValues, TName>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className={className}>
        {label ? <FormLabel size={size}>{label}</FormLabel> : null}
        <FormControl>
          <Textarea size={size} {...textareaProps} {...field} value={field.value ?? ""} />
        </FormControl>
        {description ? <FormDescription>{description}</FormDescription> : null}
        <FormMessage />
      </FormItem>
    )}
  />
);

export type CheckboxFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldBaseProps<TFieldValues, TName> & Omit<ComponentProps<typeof Checkbox>, "name" | "checked" | "defaultChecked">;

export const CheckboxField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  className,
  size,
  ...checkboxProps
}: CheckboxFieldProps<TFieldValues, TName>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className={className}>
        <div className="flex items-center gap-2">
          <FormControl>
            <Checkbox
              size={size}
              checked={Boolean(field.value)}
              onCheckedChange={(checked) => field.onChange(checked === true)}
              {...checkboxProps}
            />
          </FormControl>
          {label ? <FormLabel size={size}>{label}</FormLabel> : null}
        </div>
        {description ? <FormDescription>{description}</FormDescription> : null}
        <FormMessage />
      </FormItem>
    )}
  />
);

export type SwitchFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldBaseProps<TFieldValues, TName> & Omit<ComponentProps<typeof Switch>, "name" | "checked" | "defaultChecked">;

export const SwitchField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  className,
  size,
  ...switchProps
}: SwitchFieldProps<TFieldValues, TName>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className={className}>
        <div className="flex items-center gap-2">
          <FormControl>
            <Switch
              size={size}
              checked={Boolean(field.value)}
              onCheckedChange={field.onChange}
              {...switchProps}
            />
          </FormControl>
          {label ? <FormLabel size={size}>{label}</FormLabel> : null}
        </div>
        {description ? <FormDescription>{description}</FormDescription> : null}
        <FormMessage />
      </FormItem>
    )}
  />
);

export type SelectOption = {
  label: ReactNode;
  value: string;
  disabled?: boolean;
};

export type SelectFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldBaseProps<TFieldValues, TName> & {
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
};

export const SelectField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  className,
  size,
  options,
  placeholder,
  disabled,
}: SelectFieldProps<TFieldValues, TName>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className={className}>
        {label ? <FormLabel size={size}>{label}</FormLabel> : null}
        <Select value={field.value ?? ""} onValueChange={field.onChange} disabled={disabled}>
          <FormControl>
            <SelectTrigger size={size} aria-label={typeof label === "string" ? label : undefined}>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
          </FormControl>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {description ? <FormDescription>{description}</FormDescription> : null}
        <FormMessage />
      </FormItem>
    )}
  />
);
