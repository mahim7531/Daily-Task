import { Sidebar } from '@/components/Sidebar';
import { Navbar } from '@/components/Navbar';
import { StatsCard } from '@/components/StatsCard';
import { AnalyticsChart } from '@/components/AnalyticsChart';
import { tasks, stats } from '@/lib/mock-data';

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-slate-950/80 px-4 py-6 text-slate-100 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-8 xl:grid-cols-[18rem_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <Navbar />
          <section className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Analytics</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">Performance & flow</h1>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-400">
                Explore productivity insights and team velocity in a premium dashboard layout.
              </p>
            </div>
          </section>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatsCard key={item.title} {...item} />
            ))}
          </div>

          <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
            <AnalyticsChart />
            <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Breakdown</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Task categories</h2>
              <div className="mt-6 grid gap-4">
                {['Research', 'Design', 'Development', 'Marketing'].map((category) => (
                  <div key={category} className="rounded-3xl bg-slate-950/80 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-base font-semibold text-white">{category}</span>
                      <span className="text-sm text-slate-400">{Math.floor(Math.random() * 20) + 10} tasks</span>
                    </div>
                    <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/5">
                      <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-sky-400" style={{ width: `${Math.random() * 50 + 40}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">Weekly velocity</h2>
                <p className="mt-2 text-sm text-slate-400">Track how focus hours and completed work align over time.</p>
              </div>
              <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">{tasks.length} total tasks</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
