import { HttpError } from "../http/types";

export const normalizeError = (error: unknown): HttpError => {
  if (error instanceof HttpError) return error;
  if (error instanceof Error) {
    return new HttpError({ status: 500, errors: [error.message] });
  }
  return new HttpError({ status: 500, errors: ["Unknown error"] });
};
