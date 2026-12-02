import type { PostSummary } from "@/content";
import CardLink from "./CardLink";

export default function PostPreview(post: PostSummary) {
  return (
    <CardLink href={`/${post.slug}`}>
      <p className="text-sm text-muted">
        {post.dateFormatted} • {post.readingTime}
      </p>
      <h2 className="mb-4 text-2xl">{post.title}</h2>
      <p className="text-subtle">{post.description}</p>
    </CardLink>
  );
}
