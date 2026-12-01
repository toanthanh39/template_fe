import { parseApiData } from "@repo/core/schema";
import type { IHttp } from "@repo/core/http";

import { PostMapper } from "./mapper";
import { PostRepository } from "./repository";
import { postCreateInputSchema, postSearchInputSchema, type PostCreateInput, type PostSearchInput } from "./schema";

export class PostService {
  private readonly repo: PostRepository;

  constructor(http: IHttp) {
    this.repo = new PostRepository(http);
  }

  list(input: PostSearchInput = {}) {
    const searchInput = parseApiData(postSearchInputSchema, input, { context: "PostService.list" });
    return this.repo.getAll(PostMapper.mapSearchInputToFilter(searchInput));
  }

  get(id: number) {
    return this.repo.getOne(id);
  }

  create(input: PostCreateInput) {
    const createInput = parseApiData(postCreateInputSchema, input, { context: "PostService.create" });
    return this.repo.create(PostMapper.mapCreateInputToApi(createInput));
  }
}
