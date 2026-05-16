'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Plus } from 'lucide-react';

interface AddTaskModalProps {
  onAdd: (task: { title: string; description: string; dueDate: string; priority: string }) => void;
}

export function AddTaskModal({ onAdd }: AddTaskModalProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onAdd({ title, description, dueDate, priority });
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('Medium');
    setOpen(false);
  };

  return (
    <div>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" />
        Add task
      </Button>

      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-4 backdrop-blur-xl">
          <div className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-slate-950/95 p-8 shadow-soft">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">New task</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Create task card</h3>
              </div>
              <button className="text-slate-400 transition hover:text-white" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <Input label="Task title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Launch onboarding flow" required />
              <Input label="Description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Define steps and review copy" required />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 text-left">
                  <label className="text-sm font-medium text-slate-300">Priority</label>
                  <select
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm text-slate-100 shadow-soft outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-600/80"
                    value={priority}
                    onChange={(event) => setPriority(event.target.value)}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
                <div className="space-y-2 text-left">
                  <label className="text-sm font-medium text-slate-300">Due date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm text-slate-100 shadow-soft outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-600/80"
                    required
                  />
                </div>
              </div>
              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <Button variant="ghost" onClick={() => setOpen(false)} type="button">
                  Cancel
                </Button>
                <Button type="submit">Save task</Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
