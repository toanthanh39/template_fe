import { buildMetadata } from "@repo/core/seo";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { env } from "@/env";
import { PostService } from "@/features/example-post";
import { PostCard } from "@/features/example-post/ui/post-card";
import { getHttp } from "@/lib/http";

type PostPageProps = {
  params: Promise<{ locale: string; id: string }>;
};

export const generateMetadata = async ({ params }: PostPageProps) => {
  const { id } = await params;
  const post = await new PostService(getHttp()).get(Number(id)).catch(() => null);
  if (!post) return buildMetadata({ title: "Post" });
  return buildMetadata({
    title: post.title,
    description: post.body.slice(0, 140),
    canonical: `${env.NEXT_PUBLIC_SITE_URL}/posts/${id}`,
  });
};

const PostPage = async ({ params }: PostPageProps) => {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const post = await new PostService(getHttp()).get(Number(id)).catch(() => null);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl p-8">
      <PostCard post={post} />
    </main>
  );
};

export default PostPage;
