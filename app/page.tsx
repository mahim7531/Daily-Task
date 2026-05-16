'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, Activity, CheckCircle2 } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { Navbar } from '@/components/Navbar';
import { TaskCard } from '@/components/TaskCard';
import { StatsCard } from '@/components/StatsCard';
import { AnalyticsChart } from '@/components/AnalyticsChart';
import { AddTaskModal } from '@/components/AddTaskModal';
import { CalendarPanel } from '@/components/CalendarPanel';
import { TimelineItem } from '@/components/TimelineItem';
import { EmptyState } from '@/components/EmptyState';
import { tasks as initialTasks, stats, timelineActivity, teamMembers, type TaskItem } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const boardSections = ['Planning', 'In Progress', 'Completed'] as const;

type BoardSection = (typeof boardSections)[number];

export default function DashboardPage() {
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [taskSection, setTaskSection] = useState<Record<string, BoardSection>>(
    initialTasks.reduce((acc, task) => {
      const section = task.status === 'Completed' ? 'Completed' : task.status === 'At Risk' ? 'Planning' : 'In Progress';
      acc[task.id] = section;
      return acc;
    }, {} as Record<string, BoardSection>)
  );

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = [task.title, task.description, task.project, task.assignedTo]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });
  }, [search, priorityFilter, tasks]);

  const handleAddTask = (task: { title: string; description: string; dueDate: string; priority: string }) => {
    setTasks((current) => [
      {
        id: `t-${Date.now()}`,
        title: task.title,
        description: task.description,
        dueDate: task.dueDate,
        priority: task.priority as TaskItem['priority'],
        status: 'On Track',
        progress: 14,
        project: 'New Sprint',
        assignedTo: 'Alex',
      },
      ...current,
    ]);
  };

  const onDragStart = (event: React.DragEvent<HTMLDivElement>, taskId: string) => {
    event.dataTransfer.setData('text/plain', taskId);
  };

  const onDrop = (event: React.DragEvent<HTMLDivElement>, section: BoardSection) => {
    event.preventDefault();
    const taskId = event.dataTransfer.getData('text/plain');
    setTaskSection((current) => ({ ...current, [taskId]: section }));
  };

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  return (
    <div className="min-h-screen bg-slate-950/80 px-4 py-6 text-slate-100 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-8 xl:grid-cols-[18rem_1fr]">
        <Sidebar />

        <main className="space-y-6">
          <Navbar />

          <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
            <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Daily status</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Task board highlights</h3>
                </div>
                <AddTaskModal onAdd={handleAddTask} />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="flex flex-1 items-center gap-3 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 shadow-soft">
                  <Search className="h-5 w-5 text-slate-400" />
                  <Input
                    className="border-none bg-transparent px-0 py-0 text-slate-100 placeholder:text-slate-500 focus:ring-0"
                    placeholder="Search tasks, projects, or people"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                {(['All', 'Low', 'Medium', 'High'] as const).map((key) => (
                  <Button
                    key={key}
                    variant={priorityFilter === key ? 'default' : 'secondary'}
                    size="sm"
                    onClick={() => setPriorityFilter(key)}
                  >
                    {key}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              {stats.map((stat) => (
                <StatsCard key={stat.title} {...stat} />
              ))}
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
            <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Board</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Drag & drop task sections</h3>
                </div>
                <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">{filteredTasks.length} tasks</span>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                {boardSections.map((section) => (
                  <div
                    key={section}
                    onDrop={(event) => onDrop(event, section)}
                    onDragOver={onDragOver}
                    className="rounded-[2rem] border border-white/10 bg-slate-950/75 p-4 shadow-soft transition hover:border-slate-300/20"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <h4 className="text-base font-semibold text-white">{section}</h4>
                        <p className="text-sm text-slate-500">Drop cards here to update stage.</p>
                      </div>
                      <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-[0.28em] text-slate-400">{Object.values(taskSection).filter((value) => value === section).length}</span>
                    </div>
                    <div className="space-y-4">
                      {filteredTasks.filter((task) => taskSection[task.id] === section).length === 0 ? (
                        <div className="rounded-3xl bg-slate-900/80 p-6 text-center text-sm text-slate-500">Drag a task from another column.</div>
                      ) : (
                        filteredTasks
                          .filter((task) => taskSection[task.id] === section)
                          .map((task) => (
                            <div
                              key={task.id}
                              draggable
                              onDragStart={(event) => onDragStart(event, task.id)}
                              className="cursor-grab rounded-[1.75rem] border border-white/10 bg-slate-950/90 p-4 shadow-sm transition hover:bg-slate-900/95"
                            >
                              <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-semibold text-white">{task.title}</p>
                                <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs text-slate-300">{task.priority}</span>
                              </div>
                              <p className="mt-2 text-sm leading-6 text-slate-400">{task.description}</p>
                            </div>
                          ))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <AnalyticsChart />
              <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Pomodoro</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Focus timer</h3>
                  </div>
                  <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">25 min</span>
                </div>
                <div className="mt-6 rounded-[2rem] bg-slate-950/80 p-6 text-center shadow-inner">
                  <div className="text-6xl font-semibold text-white">24:12</div>
                  <p className="mt-3 text-sm text-slate-400">Keep the rhythm going and finish the current sprint window.</p>
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <Button size="sm" variant="default">Start</Button>
                    <Button size="sm" variant="secondary">Pause</Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Quick capture</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Recent tasks</h3>
                  </div>
                  <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">Live</span>
                </div>
                <div className="mt-6 grid gap-4">
                  {filteredTasks.slice(0, 3).map((task) => (
                    <div key={task.id} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 hover:border-slate-300/20">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm font-semibold text-white">{task.title}</span>
                        <span className="text-xs uppercase text-slate-500">{task.status}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-400">{task.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <CalendarPanel />
            </div>

            <div className="space-y-6">
              <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Quote</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Productivity mindset</h3>
                  </div>
                  <Sparkles className="h-6 w-6 text-violet-300" />
                </div>
                <p className="mt-6 text-lg leading-8 text-slate-300">“Focus does not mean saying yes. It means saying no to the distraction and yes to the work that moves you forward.”</p>
              </div>

              <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Collaboration</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Team pulse</h3>
                  </div>
                  <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">4 members</span>
                </div>
                <div className="mt-6 space-y-4">
                  {teamMembers.map((member) => (
                    <div key={member.name} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-slate-950/85 px-4 py-4">
                      <div className="grid h-12 w-12 place-items-center rounded-3xl bg-gradient-to-br from-violet-500 to-sky-500 text-white">{member.initials}</div>
                      <div>
                        <p className="font-semibold text-white">{member.name}</p>
                        <p className="text-sm text-slate-500">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Activity</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Timeline</h3>
                  </div>
                  <Activity className="h-6 w-6 text-sky-300" />
                </div>
                <div className="mt-6 space-y-4">
                  {timelineActivity.map((item) => (
                    <TimelineItem key={item.time} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Tasks overview</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Your assigned work</h3>
              </div>
              <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">Updated 5 minutes ago</span>
            </div>
            <div className="mt-8 grid gap-6">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => <TaskCard key={task.id} task={task} />)
              ) : (
                <EmptyState label="No matching tasks" message="Try adjusting your filters or adding a task to your queue." />
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
