import { z, type ZodType } from "zod";

export const createEnv = <TSchema extends ZodType>(schema: TSchema, source: NodeJS.ProcessEnv = process.env) =>
  schema.parse(source);
