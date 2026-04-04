import Link from "next/link";

type Props = {
  label: string;
  count: number;
};

export default function TrendingItem({ label, count }: Props) {
  return (
    <Link
      href={`/search?q=${encodeURIComponent(label)}`}
      className="group/item rounded-2xl border border-transparent px-4 py-3 transition-colors hover:border-[var(--border)] hover:bg-[rgba(255,255,255,0.02)]"
    >
      <div className="mt-1 font-semibold text-[var(--text)] group-hover/item:text-[var(--accent)]">
        #{label}
      </div>
      <div className="mt-1 text-sm text-[var(--muted)]">
        {count} {count === 1 ? "post" : "posts"}
      </div>
    </Link>
  );
}
