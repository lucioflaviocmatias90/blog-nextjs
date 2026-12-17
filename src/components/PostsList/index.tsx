import { findAllPublicPostsCached } from "@/lib/post/queries";
import PostCoverImage from "../PostCoverImage";
import PostSummary from "../PostSummary";

export default async function PostsList() {
  const publishedPosts = await findAllPublicPostsCached();
  const posts = publishedPosts.slice(1);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => {
        const postLink = `/post/${post.slug}`;

        return (
          <div className="flex flex-col gap-4 group" key={post.id}>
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
              postHeading="h2"
              postLink={`/post/${post.slug}`}
              postTitle={post.title}
              postCreated={post.createdAt}
              postExcerpt={post.excerpt}
            />
          </div>
        );
      })}
    </div>
  );
}
