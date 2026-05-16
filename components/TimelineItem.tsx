'use client';

interface TimelineItemProps {
  time: string;
  title: string;
  detail: string;
}

export function TimelineItem({ time, title, detail }: TimelineItemProps) {
  return (
    <div className="relative pl-10">
      <div className="absolute left-4 top-2 h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_0_8px_rgba(124,58,237,0.08)]" />
      <div className="rounded-3xl border border-white/10 bg-slate-950/75 p-4 shadow-soft">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>{time}</span>
          <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-500">Upcoming</span>
        </div>
        <h4 className="mt-3 text-lg font-semibold text-white">{title}</h4>
        <p className="mt-2 text-sm leading-6 text-slate-400">{detail}</p>
      </div>
    </div>
  );
}
