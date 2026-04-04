import RecommendationArea from "./recommendation-area";
import SearchInput from "./search-input";
import TrendingArea from "./trending-area";

export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-96 overflow-hidden lg:flex">
      <div className="no-scrollbar -mr-6 flex h-full w-[calc(100%+24px)] flex-col gap-6 overflow-y-auto px-6 py-6 pr-12">
        <SearchInput hideOnSearch />
        <TrendingArea />
        <RecommendationArea />
      </div>
    </aside>
  );
}
