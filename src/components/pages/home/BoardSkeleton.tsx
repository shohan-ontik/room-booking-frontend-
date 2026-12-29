import { card } from "@/lib/ui";

/** Same layout as the board, shown until the browser's clock is known. */
export function BoardSkeleton({ rows }: { rows: number }) {
  return (
    <div className="animate-pulse space-y-6 motion-reduce:animate-none" role="status" aria-label="Loading rooms">
      <div className="h-14 w-72 max-w-full rounded-lg bg-muted" />
      <div className="h-10 rounded-lg bg-muted" />
      <div className={`${card} divide-y divide-line`}>
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="p-4">
            <div className="h-16 rounded-lg bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
