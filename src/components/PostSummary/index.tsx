import { formatDatetime, formatDistanceToNow } from "@/utils/format-datetime";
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
      <time
        className="text-slate-600 block text-sm/tight"
        dateTime={postCreated}
        title={formatDistanceToNow(postCreated)}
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
