"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { getHttp } from "@/lib/http";

import { PostService } from "../api/service";
import type { PostCreateInput } from "../api/types";
import { examplePostKeys } from "./keys";

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  const service = new PostService(getHttp());

  return useMutation({
    mutationFn: (input: PostCreateInput) => service.create(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: examplePostKeys.all });
    },
  });
};
