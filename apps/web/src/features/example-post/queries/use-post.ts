"use client";

import { useQuery } from "@tanstack/react-query";

import { getHttp } from "@/lib/http";

import { PostService } from "../api/service";
import { examplePostKeys } from "./keys";

export const usePost = (id: number) => {
  const service = new PostService(getHttp());
  return useQuery({
    queryKey: examplePostKeys.detail(id),
    queryFn: () => service.get(id),
    enabled: Number.isFinite(id),
  });
};
