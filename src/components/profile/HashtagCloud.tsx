import type { WeightedTag } from "@/types";

export function HashtagCloud({ tags }: { tags: WeightedTag[] }) {
  if (!tags?.length) return null;
  const top = tags.slice(0, 12);

  return (
    <section className="border-line bg-surface shadow-card rounded-2xl border p-5">
      <h2 className="text-subtle text-sm font-medium tracking-wide uppercase">
        Top hashtags
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {top.map((tag) => (
          <li
            key={tag.tag}
            className="border-line bg-surface-muted text-content rounded-full border px-3 py-1 text-sm"
          >
            <span className="text-subtle">#</span>
            {tag.tag}
          </li>
        ))}
      </ul>
    </section>
  );
}
