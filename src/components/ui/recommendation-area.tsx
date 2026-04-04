import { highlightedUsers } from "@/data/post";
import RecommendationItem from "./recommendation-item";
import RecommendationItemSkeleton from "../skeletons/recommendation-item-skeleton";

export default function RecommendationArea() {
  return (
    <div className="rounded-[28px] border border-[var(--border)] bg-[var(--panel)] shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
      <h2 className="px-6 pt-6 text-xl font-semibold">Who to follow</h2>
      <div className="flex flex-col gap-1 p-3 pt-4">
        {highlightedUsers.map((suggestedUser) => (
          <RecommendationItem
            key={suggestedUser.username}
            user={suggestedUser}
          />
        ))}
        <RecommendationItemSkeleton />
      </div>
    </div>
  );
}
