import { user } from "@/data/user";
import RecommendationItem from "./recommendation-item";
import RecommendationItemSkeleton from "../skeletons/recommendation-item-skeleton";

export default function RecommendationArea() {
  return (
    <div className="bg-gray-700 rounded-3xl">
      <h2 className="text-xl p-6">Who to follow</h2>
      <div className="flex flex-col gap-4 p-6 pt-0">
        <RecommendationItem user={user} />
        <RecommendationItemSkeleton />
        <RecommendationItemSkeleton />
      </div>
    </div>
  );
}
