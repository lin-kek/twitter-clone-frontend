export default function TrendingItemSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-2 rounded-2xl border border-slate-700/70 bg-slate-800/50 px-4 py-3">
      <div className="h-4 w-3/4 rounded-full bg-slate-500 mt-1"></div>
      <div className="h-3 w-1/3 rounded-full bg-slate-600 mt-1"></div>
    </div>
  );
}
