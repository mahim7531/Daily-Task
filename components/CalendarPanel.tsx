'use client';

import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';

export function CalendarPanel() {
  return (
    <div className="glass-card rounded-[2rem] border-white/10 p-6 shadow-soft">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Calendar</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Sprint schedule</h3>
        </div>
        <div className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/80 px-4 py-3 text-sm text-slate-200">
          <button className="rounded-2xl p-2 hover:bg-white/10"><ChevronLeft className="h-4 w-4" /></button>
          May 2026
          <button className="rounded-2xl p-2 hover:bg-white/10"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-3 text-center text-xs text-slate-500">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="font-semibold text-slate-400">{day}</div>
        ))}
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-12 rounded-3xl"></div>
        ))}
        {[1, 2, 3, 4, 5, 6, 7].map((day) => (
          <div key={day} className="flex h-16 flex-col items-center justify-between rounded-3xl border border-white/10 bg-slate-950/80 p-3 text-sm text-slate-200 shadow-inner">
            <span className="text-slate-400">{day}</span>
            <span className="mt-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-sky-500 text-xs font-semibold text-white">{day}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl bg-slate-950/70 p-4 text-sm text-slate-300">
        <div className="flex items-center gap-3">
          <CalendarDays className="h-5 w-5 text-sky-300" />
          <span>Next sync: May 21 at 10:00 AM</span>
        </div>
      </div>
    </div>
  );
}
