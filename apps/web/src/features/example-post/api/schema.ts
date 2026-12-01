import { z } from "zod";

export const postJsonSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

export const postJsonListSchema = z.array(postJsonSchema);

export const postFilterSchema = z.object({
  userId: z.number().optional(),
});

export const postSearchInputSchema = z.object({
  userId: z.number().optional(),
});

export const postCreateInputSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  userId: z.number().optional(),
});

export const postCreateDtoSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  userId: z.number(),
});

export type PostJson = z.infer<typeof postJsonSchema>;
export type PostFilter = z.infer<typeof postFilterSchema>;
export type PostSearchInput = z.infer<typeof postSearchInputSchema>;
export type PostCreateInput = z.infer<typeof postCreateInputSchema>;
export type PostCreateDto = z.infer<typeof postCreateDtoSchema>;
