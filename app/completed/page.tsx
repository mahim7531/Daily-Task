import { Sidebar } from '@/components/Sidebar';
import { Navbar } from '@/components/Navbar';
import { TaskCard } from '@/components/TaskCard';
import { tasks } from '@/lib/mock-data';

export default function CompletedPage() {
  const completedTasks = tasks.filter((task) => task.status === 'Completed');

  return (
    <div className="min-h-screen bg-slate-950/80 px-4 py-6 text-slate-100 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-8 xl:grid-cols-[18rem_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <Navbar />
          <section className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Archive</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">Completed tasks</h1>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-400">
                Review what’s finished and keep your momentum visible as the team closes more work.
              </p>
            </div>
          </section>

          <section className="grid gap-6">
            {completedTasks.length ? (
              completedTasks.map((task) => <TaskCard key={task.id} task={task} />)
            ) : (
              <div className="glass-card rounded-[2rem] border border-white/10 p-10 text-center shadow-soft">
                <h2 className="text-2xl font-semibold text-white">Nothing completed yet</h2>
                <p className="mt-4 text-slate-400">Complete a task to see it appear in this archive.</p>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
