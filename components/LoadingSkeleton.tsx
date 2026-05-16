'use client';

export function LoadingSkeleton() {
  return (
    <div className="space-y-5">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-[2rem] bg-slate-900/70 p-6 shadow-soft">
          <div className="mb-4 h-5 w-3/4 rounded-full bg-slate-800" />
          <div className="grid gap-3">
            <div className="h-3 rounded-full bg-slate-800" />
            <div className="h-3 rounded-full bg-slate-800" />
            <div className="h-3 w-5/6 rounded-full bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
