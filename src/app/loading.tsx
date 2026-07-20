import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="space-y-6 animate-pulse-soft">
        <Skeleton variant="title" className="w-1/3" />
        <Skeleton variant="text" className="w-1/4" />
        <div className="flex gap-3 mt-6">
          <Skeleton variant="text" className="w-64 h-10" />
          <Skeleton variant="text" className="w-24 h-10" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <Skeleton variant="card" className="h-52" />
          <Skeleton variant="card" className="h-52" />
          <Skeleton variant="card" className="h-52" />
          <Skeleton variant="card" className="h-52" />
          <Skeleton variant="card" className="h-52" />
          <Skeleton variant="card" className="h-52" />
        </div>
      </div>
    </div>
  );
}
