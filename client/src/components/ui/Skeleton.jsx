import { cn } from "@/lib/utils";
function Skeleton({ className, ...props }) {
  return <div className={cn("animate-pulse rounded-md bg-white/10", className)} {...props} />;
}
function TableSkeleton({ rows = 6, cols = 5 }) {
  return (
    <div className="space-y-2 p-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="grid gap-3"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}
        >
          {Array.from({ length: cols }).map((__, j) => (
            <Skeleton key={j} className="h-6" />
          ))}
        </div>
      ))}
    </div>
  );
}
export default Skeleton;
export { Skeleton, TableSkeleton };
