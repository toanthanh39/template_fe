import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

import { Link } from "@/i18n/navigation";

import type { PostJson } from "../api/types";

type PostCardProps = {
  post: PostJson;
};

export const PostCard = ({ post }: PostCardProps) => (
  <Card>
    <CardHeader>
      <CardTitle>
        <Link href={`/posts/${post.id}`} className="hover:underline">
          {post.title}
        </Link>
      </CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">{post.body}</p>
    </CardContent>
  </Card>
);
