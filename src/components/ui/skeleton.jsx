import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "skeleton-shimmer relative overflow-hidden rounded-md bg-neutral-900 border border-white/5",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
