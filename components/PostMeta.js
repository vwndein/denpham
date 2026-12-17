import { IconCalendar, IconClock } from "@tabler/icons-react";
import { formatDate } from "@/data/posts";

export default function PostMeta({ post }) {
  return (
    <div className="meta">
      <span>
        <IconCalendar size={15} /> {formatDate(post.date)}
      </span>
      <span>
        <IconClock size={15} /> {post.minutes} min read
      </span>
    </div>
  );
}
