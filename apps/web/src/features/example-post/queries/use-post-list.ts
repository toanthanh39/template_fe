"use client";

import { useQuery } from "@tanstack/react-query";

import { getHttp } from "@/lib/http";

import { PostService } from "../api/service";
import type { PostSearchInput } from "../api/types";
import { examplePostKeys } from "./keys";

export const usePostList = (input: PostSearchInput = {}) => {
  const service = new PostService(getHttp());
  return useQuery({
    queryKey: examplePostKeys.list(input),
    queryFn: () => service.list(input),
  });
};
