"use client";

import { Form, SubmitButton, TextareaField, TextField, useFormStore } from "@repo/ui";
import { z } from "zod";

import { useCreatePost } from "../queries/use-create-post";

export type PostFormCopy = {
  title: string;
  body: string;
  save: string;
  saving: string;
  createdId: string;
};

type PostFormProps = {
  copy: PostFormCopy;
};

const postFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  body: z.string().min(1, "Body is required"),
});

type PostFormValues = z.infer<typeof postFormSchema>;

const PostFormStatus = ({ copy }: { copy: PostFormCopy }) => {
  const createPost = useCreatePost();
  const { isSubmitting } = useFormStore<PostFormValues>();

  if (!createPost.isSuccess) return null;

  return (
    <p className="text-sm text-muted-foreground" aria-live="polite">
      {isSubmitting ? null : copy.createdId.replace("{id}", String(createPost.data.id))}
    </p>
  );
};

export const PostForm = ({ copy }: PostFormProps) => {
  const createPost = useCreatePost();

  const handleSubmit = (values: PostFormValues) => {
    createPost.mutate(values);
  };

  return (
    <Form
      schema={postFormSchema}
      defaultValues={{ title: "", body: "" }}
      onSubmit={handleSubmit}
      className="flex flex-col gap-3"
    >
      <PostFormFields copy={copy} isPending={createPost.isPending} />
      <PostFormStatus copy={copy} />
    </Form>
  );
};

const PostFormFields = ({ copy, isPending }: { copy: PostFormCopy; isPending: boolean }) => {
  const { form } = useFormStore<PostFormValues>();

  return (
    <>
      <TextField
        control={form.control}
        name="title"
        label={copy.title}
        size={{ base: "sm", md: "md" }}
      />
      <TextareaField
        control={form.control}
        name="body"
        label={copy.body}
        size={{ base: "sm", md: "md" }}
      />
      <SubmitButton disabled={isPending} loadingLabel={copy.saving} size={{ base: "sm", md: "md" }}>
        {copy.save}
      </SubmitButton>
    </>
  );
};
