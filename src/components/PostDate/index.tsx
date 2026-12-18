import { formatDatetime, formatDistanceToNow } from "@/utils/format-datetime";

type PostDateProps = {
  dateTime: string;
};

export default async function PostDate({ dateTime }: PostDateProps) {
  const relativeDate = await formatDistanceToNow(dateTime);
  return (
    <time
      className="text-slate-600 text-sm/tight"
      dateTime={dateTime}
      title={relativeDate}
    >
      {formatDatetime(dateTime)}
    </time>
  );
}
