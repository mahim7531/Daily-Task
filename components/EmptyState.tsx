'use client';

export function EmptyState({ label = 'No tasks yet', message = 'Create a new task to get your workflow moving.' }: { label?: string; message?: string }) {
  return (
    <div className="glass-card rounded-[2rem] border-white/10 p-10 text-center shadow-soft">
      <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-violet-500/20 to-sky-500/20 text-5xl text-white">✨</div>
      <h3 className="text-2xl font-semibold text-white">{label}</h3>
      <p className="mt-4 text-sm leading-6 text-slate-400">{message}</p>
    </div>
  );
}
