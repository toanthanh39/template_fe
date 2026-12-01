import { z, type ZodType } from "zod";

import { HttpError } from "../http/types";

type ParseApiDataOptions = {
  context: string;
};

export const parseApiData = <TSchema extends ZodType>(
  schema: TSchema,
  data: unknown,
  options: ParseApiDataOptions
): z.infer<TSchema> => {
  const result = schema.safeParse(data);
  if (result.success) return result.data;

  const errors = result.error.issues.map((issue) => {
    const path = issue.path.length > 0 ? issue.path.join(".") : "root";
    return `${options.context}: ${path} ${issue.message}`;
  });

  throw new HttpError({
    status: 422,
    errors,
    error_detail: result.error.issues,
  });
};
