import RecommendationArea from "./recommendation-area";
import SearchInput from "./search-input";
import TrendingArea from "./trending-area";

export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-96 flex-col gap-6 px-6 py-6 lg:flex">
      <SearchInput hideOnSearch />
      <TrendingArea />
      <RecommendationArea />
    </aside>
  );
}
