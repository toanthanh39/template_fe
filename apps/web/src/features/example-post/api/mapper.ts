import { parseApiData } from "@repo/core/schema";

import {
  postCreateDtoSchema,
  postFilterSchema,
  type PostCreateInput,
  type PostSearchInput,
} from "./schema";

export const PostMapper = {
  mapSearchInputToFilter: (input: PostSearchInput) =>
    parseApiData(postFilterSchema, { userId: input.userId }, { context: "PostMapper.mapSearchInputToFilter" }),
  mapCreateInputToApi: (input: PostCreateInput) =>
    parseApiData(
      postCreateDtoSchema,
      {
        title: input.title,
        body: input.body,
        userId: input.userId ?? 1,
      },
      { context: "PostMapper.mapCreateInputToApi" }
    ),
};
