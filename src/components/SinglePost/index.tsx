import { findPostBySlugCached } from "@/lib/post/queries";
import Image from "next/image";
import { notFound } from "next/navigation";
import PostDate from "../PostDate";
import PostHeading from "../PostHeading";
import SafeMarkdown from "../SafeMarkdown";

type SinglePostProps = {
  slug: string;
};

export default async function SinglePost({ slug }: SinglePostProps) {
  const post = await findPostBySlugCached(slug).catch(() => undefined);

  if (!post) notFound();

  return (
    <article>
      <header className="group flex flex-col gap-4 mb-4">
        <Image
          className="rounded-xl"
          src={post.coverImageUrl}
          width={1200}
          height={720}
          alt={post.title}
        />

        <PostHeading url={`/post/${post.slug}`} as="h1">
          {post.title}
        </PostHeading>

        <p>
          {post.author} | <PostDate dateTime={post.updatedAt} />
        </p>
      </header>

      <p className="mb-4 text-xl text-slate-600 italic">{post.excerpt}</p>

      <SafeMarkdown markdown={post.content} />
    </article>
  );
}
