import { formatDatetime, formatDistanceToNow } from "@/utils/format-datetime";
import PostHeading from "../PostHeading";

type PostSummaryProps = {
  postHeading: "h1" | "h2";
  postLink: string;
  postCreated: string;
  postTitle: string;
  postExcerpt: string;
};

export default async function PostSummary({
  postHeading,
  postLink,
  postCreated,
  postTitle,
  postExcerpt,
}: PostSummaryProps) {
  const relativeDate = await formatDistanceToNow(postCreated);

  return (
    <div className="flex flex-col gap-4 sm:justify-center">
      <time
        className="text-slate-600 block text-sm/tight"
        dateTime={postCreated}
        title={relativeDate}
      >
        {formatDatetime(postCreated)}
      </time>

      <PostHeading url={postLink} as={postHeading}>
        {postTitle}
      </PostHeading>

      <p>{postExcerpt}</p>
    </div>
  );
}
