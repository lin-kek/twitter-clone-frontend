import TrendingItemSkeleton from "../skeletons/trending-item-skeleton";
import TrendingItem from "./trending-item";

export default function TrendingArea() {
  return (
    <div className="bg-gray-700 rounded-3xl">
      <h2 className="text-xl p-6">What is happening</h2>
      <div className="flex flex-col gap-4 p-6 pt-0">
        <TrendingItem label="#test 1" count={446} />
        <TrendingItem label="#test 2" count={311} />
        <TrendingItem label="#test 3" count={1} />
        <TrendingItemSkeleton />
      </div>
    </div>
  );
}
