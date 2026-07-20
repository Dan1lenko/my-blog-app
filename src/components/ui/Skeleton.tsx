type SkeletonVariant = "text" | "title" | "card" | "circle";

interface SkeletonProps {
  variant?: SkeletonVariant;
  className?: string;
  count?: number;
}

const variantClasses: Record<SkeletonVariant, string> = {
  text: "h-4 rounded",
  title: "h-7 rounded-lg w-3/4",
  card: "h-48 rounded-xl",
  circle: "h-10 w-10 rounded-full",
};

export default function Skeleton({
  variant = "text",
  className = "",
  count = 1,
}: SkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`skeleton-shimmer ${variantClasses[variant]} ${className}`}
        />
      ))}
    </>
  );
}
