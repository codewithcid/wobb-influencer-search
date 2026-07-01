import { Heart, MessageCircle } from "lucide-react";
import { formatCompact } from "@/lib/format";
import type { TopPost } from "@/types";

export function TopPosts({ posts }: { posts: TopPost[] }) {
  const withMedia = posts.filter((p) => p.image || p.thumbnail).slice(0, 6);
  if (withMedia.length === 0) return null;

  return (
    <section>
      <h2 className="text-subtle mb-3 text-sm font-medium tracking-wide uppercase">
        Top posts
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {withMedia.map((post) => (
          <a
            key={post.post_id}
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group border-line bg-surface-muted relative aspect-square overflow-hidden rounded-xl border"
          >
            <img
              src={post.thumbnail || post.image}
              alt={post.text ? post.text.slice(0, 80) : "Post thumbnail"}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-black/0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="flex gap-3 text-xs font-medium text-white">
                {post.stat?.likes !== undefined && (
                  <span className="flex items-center gap-1">
                    <Heart className="size-3.5" aria-hidden="true" />
                    {formatCompact(post.stat.likes)}
                  </span>
                )}
                {post.stat?.comments !== undefined && (
                  <span className="flex items-center gap-1">
                    <MessageCircle className="size-3.5" aria-hidden="true" />
                    {formatCompact(post.stat.comments)}
                  </span>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
