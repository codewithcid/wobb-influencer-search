import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { formatCompact } from "@/lib/format";
import type { SimilarUser } from "@/types";

export function SimilarCreators({ users }: { users: SimilarUser[] }) {
  const top = users.slice(0, 6);
  if (top.length === 0) return null;

  return (
    <section className="border-line bg-surface shadow-card rounded-2xl border p-5">
      <h2 className="text-subtle mb-3 text-sm font-medium tracking-wide uppercase">
        Similar creators
      </h2>
      <ul className="space-y-1">
        {top.map((user) => (
          <li key={user.user_id}>
            <a
              href={user.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:bg-surface-muted flex items-center gap-3 rounded-xl p-2 transition-colors"
            >
              <Avatar
                src={user.picture}
                alt={user.fullname || user.username}
                size={40}
              />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 truncate text-sm font-medium">
                  <span className="truncate">@{user.username}</span>
                  <VerifiedBadge verified={user.is_verified} size={13} />
                </p>
                <p className="text-muted truncate text-xs">
                  {formatCompact(user.followers)} followers
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
