export default function RecommendationItemSkeleton() {
  return (
    <div className="flex animate-pulse items-center gap-3 rounded-2xl border border-slate-700/70 bg-slate-800/50 px-3 py-3">
      <div className="size-12 rounded-full bg-slate-500"></div>
      <div className="flex flex-1 flex-col gap-2">
        <div className="h-4 w-3/4 rounded-full bg-slate-500"></div>
        <div className="h-3 w-1/3 rounded-full bg-slate-600"></div>
      </div>
      <div className="h-9 w-22 rounded-full bg-slate-600"></div>
    </div>
  );
}
