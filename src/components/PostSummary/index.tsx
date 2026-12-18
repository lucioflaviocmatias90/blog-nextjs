import PostDate from "../PostDate";
import PostHeading from "../PostHeading";

type PostSummaryProps = {
  postHeading: "h1" | "h2";
  postLink: string;
  postCreated: string;
  postTitle: string;
  postExcerpt: string;
};

export default function PostSummary({
  postHeading,
  postLink,
  postCreated,
  postTitle,
  postExcerpt,
}: PostSummaryProps) {
  return (
    <div className="flex flex-col gap-4 sm:justify-center">
      <PostDate dateTime={postCreated} />

      <PostHeading url={postLink} as={postHeading}>
        {postTitle}
      </PostHeading>

      <p>{postExcerpt}</p>
    </div>
  );
}
