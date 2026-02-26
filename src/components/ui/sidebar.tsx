import RecommendationArea from "./recommendation-area";
import SearchInput from "./search-input";
import TrendingArea from "./trending-area";

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col gap-6 sticky top-0 w-96 px-8 py-6 border-l-2 border-gray-900 h-screen">
      <SearchInput hideOnSearch />
      <TrendingArea />
      <RecommendationArea />
    </aside>
  );
}
