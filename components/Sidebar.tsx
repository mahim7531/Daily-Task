import Link from 'next/link';
import { CalendarDays, CheckCircle2, Settings2, Sparkles, Square } from 'lucide-react';

const items = [
  { href: '/', label: 'Dashboard', icon: Sparkles },
  { href: '/my-tasks', label: 'My Tasks', icon: Square },
  { href: '/completed', label: 'Completed', icon: CheckCircle2 },
  { href: '/analytics', label: 'Analytics', icon: CalendarDays },
  { href: '/settings', label: 'Settings', icon: Settings2 },
];

export function Sidebar() {
  return (
    <aside className="hidden xl:block w-72 shrink-0 rounded-[2rem] border border-white/10 bg-slate-950/75 p-6 shadow-soft backdrop-blur-xl">
      <div className="mb-10">
        <div className="inline-flex items-center gap-3 rounded-3xl bg-white/5 px-4 py-3 text-slate-100 shadow-glow">
          <div className="grid h-11 w-11 place-items-center rounded-3xl bg-gradient-to-br from-violet-500 to-sky-500 text-white shadow-xl">
            D
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Daily</p>
            <h1 className="text-xl font-semibold text-white">Task Flow</h1>
          </div>
        </div>
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-4 rounded-3xl border border-white/5 bg-white/3 px-4 py-4 text-sm font-medium text-slate-200 transition hover:border-slate-400/20 hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-5 w-5 text-slate-300 transition group-hover:text-white" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-10 rounded-3xl bg-gradient-to-r from-violet-500/10 via-slate-900/70 to-sky-500/10 p-5 text-slate-100 shadow-glow">
        <p className="text-sm text-slate-300">Need focus?</p>
        <p className="mt-3 text-lg font-semibold">Stay ahead with your task cadence.</p>
        <div className="mt-5 flex items-center justify-between rounded-3xl bg-slate-950/70 p-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Focus streak</p>
            <p className="mt-2 text-2xl font-semibold text-white">5 days</p>
          </div>
          <div className="h-12 w-12 rounded-3xl bg-white/10 text-slate-300 grid place-items-center">⏱</div>
        </div>
      </div>
    </aside>
  );
}
