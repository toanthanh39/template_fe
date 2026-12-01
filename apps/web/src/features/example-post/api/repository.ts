import { parseApiData } from "@repo/core/schema";
import type { IHttp } from "@repo/core/http";

import { postCreateDtoSchema, postJsonListSchema, postJsonSchema, type PostCreateDto, type PostFilter } from "./schema";

export class PostRepository {
  constructor(private readonly http: IHttp) {}

  async getAll(filter: PostFilter) {
    const data = await this.http.get<unknown>("/posts", {
      params: { userId: filter.userId },
      next: { revalidate: 60, tags: ["posts"] },
    });
    return parseApiData(postJsonListSchema, data, { context: "PostRepository.getAll" });
  }

  async getOne(id: number) {
    const data = await this.http.get<unknown>(`/posts/${id}`, {
      next: { revalidate: 60, tags: ["posts", `post-${id}`] },
    });
    return parseApiData(postJsonSchema, data, { context: "PostRepository.getOne" });
  }

  async create(dto: PostCreateDto) {
    const payload = parseApiData(postCreateDtoSchema, dto, { context: "PostRepository.create.input" });
    const data = await this.http.post<unknown>("/posts", payload);
    return parseApiData(postJsonSchema, data, { context: "PostRepository.create" });
  }
}
