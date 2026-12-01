import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { getQueryClient } from "@repo/core/query";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PostService } from "@/features/example-post";
import { examplePostKeys } from "@/features/example-post/queries/keys";
import { PostCard } from "@/features/example-post/ui/post-card";
import { PostForm } from "@/features/example-post/ui/post-form";
import { getHttp } from "@/lib/http";

type PostsPageProps = {
  params: Promise<{ locale: string }>;
};

const PostsPage = async ({ params }: PostsPageProps) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const queryClient = getQueryClient();
  const service = new PostService(getHttp());

  await queryClient.prefetchQuery({
    queryKey: examplePostKeys.list({}),
    queryFn: () => service.list({}),
  });

  const posts = (await queryClient.getQueryData(examplePostKeys.list({}))) as Awaited<
    ReturnType<typeof service.list>
  >;

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <main className="mx-auto flex max-w-3xl flex-col gap-8 p-8">
        <h1 className="text-2xl font-semibold">{t("posts")}</h1>
        <PostForm
          copy={{
            title: t("title"),
            body: t("body"),
            save: t("save"),
            saving: t("saving"),
            createdId: t.raw("createdId"),
          }}
        />
        <div className="flex flex-col gap-4">
          {posts.slice(0, 8).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </main>
    </HydrationBoundary>
  );
};

export default PostsPage;
