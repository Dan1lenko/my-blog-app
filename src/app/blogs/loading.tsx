import Skeleton from "@/components/ui/Skeleton";

export default function BlogsLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="space-y-6">
        <Skeleton variant="title" className="w-48" />
        <Skeleton variant="text" className="w-64" />
        <div className="flex gap-3">
          <Skeleton variant="text" className="w-64 h-10" />
          <Skeleton variant="text" className="w-20 h-10" />
          <Skeleton variant="text" className="w-20 h-10" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-surface-card border border-border-subtle rounded-xl p-6 space-y-4"
            >
              <Skeleton variant="title" className="w-3/4" />
              <Skeleton variant="text" count={3} className="space-y-2" />
              <div className="flex justify-between pt-4 border-t border-border-subtle">
                <Skeleton variant="text" className="w-24" />
                <Skeleton variant="text" className="w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
