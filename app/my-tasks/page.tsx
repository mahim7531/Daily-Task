import { Sidebar } from '@/components/Sidebar';
import { Navbar } from '@/components/Navbar';
import { TaskCard } from '@/components/TaskCard';
import { tasks } from '@/lib/mock-data';

export default function MyTasksPage() {
  const openTasks = tasks.filter((task) => task.status !== 'Completed');

  return (
    <div className="min-h-screen bg-slate-950/80 px-4 py-6 text-slate-100 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-8 xl:grid-cols-[18rem_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <Navbar />
          <section className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Focus list</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">My tasks</h1>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-400">
                Keep your workload organized with priority signals, deadlines, and progress insights.
              </p>
            </div>
          </section>

          <section className="grid gap-6">
            <div className="grid gap-6 xl:grid-cols-2">
              <TaskCard task={openTasks[0]} />
              <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Quick stats</p>
                <div className="mt-6 grid gap-4">
                  <div className="rounded-3xl bg-slate-950/80 p-5">
                    <p className="text-sm text-slate-400">Upcoming deadline</p>
                    <p className="mt-3 text-2xl font-semibold text-white">{openTasks[1]?.dueDate || 'May 24'}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-5">
                    <p className="text-sm text-slate-400">Active projects</p>
                    <p className="mt-3 text-2xl font-semibold text-white">7</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-white">Running tasks</h2>
                <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">{openTasks.length} active</span>
              </div>
              <div className="mt-6 grid gap-6">
                {openTasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
