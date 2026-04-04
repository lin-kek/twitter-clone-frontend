import { trendingTopics } from "@/data/post";
import TrendingItemSkeleton from "../skeletons/trending-item-skeleton";
import TrendingItem from "./trending-item";

export default function TrendingArea() {
  return (
    <div className="rounded-[28px] border border-[var(--border)] bg-[var(--panel)] shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
      <h2 className="px-6 pt-6 text-xl font-semibold">What is happening</h2>
      <div className="flex flex-col gap-1 p-3 pt-4">
        {trendingTopics.map((trend) => (
          <TrendingItem
            key={trend.label}
            label={trend.label}
            count={trend.postCount}
          />
        ))}
        <TrendingItemSkeleton />
      </div>
    </div>
  );
}
