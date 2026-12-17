import { findAllPublicPostsCached } from "@/lib/post/queries";
import PostCoverImage from "../PostCoverImage";
import PostSummary from "../PostSummary";

export default async function FeaturedPost() {
  const publishedPosts = await findAllPublicPostsCached();
  const post = publishedPosts[0];
  const postLink = `/post/${post.slug}`;

  return (
    <section className="grid grid-cols-1 gap-8 mb-16 sm:grid-cols-2 group">
      <PostCoverImage
        imageProps={{
          src: post.coverImageUrl,
          width: 1200,
          height: 720,
          loading: "eager", // TODO: opcional - remover depois
          alt: post.title,
        }}
        linkProps={{
          href: postLink,
        }}
      />

      <PostSummary
        postHeading="h1"
        postLink={postLink}
        postTitle={post.title}
        postCreated={post.createdAt}
        postExcerpt={post.excerpt}
      />
    </section>
  );
}
