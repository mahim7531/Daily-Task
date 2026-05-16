'use client';

import { motion } from 'framer-motion';
import { CalendarDays, CheckCircle2, Clock3, Flag } from 'lucide-react';
import { Badge } from './ui/badge';
import type { TaskItem } from '@/lib/mock-data';

interface TaskCardProps {
  task: TaskItem;
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="glass-card overflow-hidden rounded-[2rem] border border-white/10 p-6 shadow-soft"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-white">{task.title}</h3>
            <Badge status={task.priority} />
          </div>
          <p className="text-sm leading-6 text-slate-400">{task.description}</p>
        </div>
        <div className="flex items-center gap-3 rounded-3xl bg-slate-950/70 px-4 py-3 text-sm text-slate-300">
          <Clock3 className="h-4 w-4 text-sky-300" />
          Due {task.dueDate}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl bg-slate-950/70 p-4 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Status</span>
          <div className="mt-3 flex items-center gap-2 text-white">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{task.status}</span>
          </div>
        </div>
        <div className="rounded-3xl bg-slate-950/70 p-4 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Project</span>
          <p className="mt-3 text-white">{task.project}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/70 p-4 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Owner</span>
          <p className="mt-3 flex items-center gap-2 text-white">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-slate-800 text-xs font-semibold text-slate-200">{task.assignedTo.slice(0, 2)}</span>
            {task.assignedTo}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-slate-950/75 p-4">
        <div className="flex items-center justify-between gap-4 text-sm text-slate-300">
          <span>Task progress</span>
          <span className="text-white font-semibold">{task.progress}%</span>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-sky-400 transition-all" style={{ width: `${task.progress}%` }} />
        </div>
      </div>
    </motion.article>
  );
}
