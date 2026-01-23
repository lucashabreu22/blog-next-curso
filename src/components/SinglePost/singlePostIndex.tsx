import { findPostBySlugCached } from "@/lib/post/queries";
import Image from "next/image";
import { PostHeading } from "../PostHeading";
import { formatDateTime, formatRelativeDate } from "@/utils/format-datetime";
import { SafeMarkdown } from "../SafeMarkdown/safeMarkdownIndex";

type SinglePstIndexProps = {
  slug: string;
};

export default async function SinglePostIndex({ slug }: SinglePstIndexProps) {
  const post = await findPostBySlugCached(slug);
  return (
    <article className="mb-16">
      <header className="group flex flex-col gap-4 mb-4">
        <Image
          className="rounded-xl"
          src={post.coverImageUrl}
          alt={post.title}
          width={1200}
          height={720}
        />

        <PostHeading url={`/post/${post.slug}`} as="h2">
          {post.title}
        </PostHeading>

        <p>
          {post.author} |{" "}
          <time
            className="text-slate-600 text-sm"
            dateTime={post.createdAt}
            title={formatRelativeDate(post.createdAt)}
          >
            {formatDateTime(post.createdAt)}
          </time>
        </p>
      </header>

      <SafeMarkdown markdown={post.content} />
    </article>
  );
}
