'use client';

import { motion } from 'framer-motion';

const monthlyData = [
  { label: 'Mon', value: 52 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 76 },
  { label: 'Thu', value: 63 },
  { label: 'Fri', value: 84 },
  { label: 'Sat', value: 72 },
  { label: 'Sun', value: 90 },
];

export function AnalyticsChart() {
  return (
    <div className="glass-card rounded-[2rem] border-white/10 p-6 shadow-soft">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Weekly rhythm</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Focus and completion flow</h3>
        </div>
        <span className="rounded-3xl bg-slate-950/80 px-4 py-2 text-sm text-slate-300">+18% peak</span>
      </div>

      <div className="grid gap-4">
        {monthlyData.map((item, index) => (
          <div key={item.label} className="flex items-center gap-4">
            <div className="w-10 text-right text-sm font-semibold text-slate-400">{item.label}</div>
            <div className="relative flex-1 overflow-hidden rounded-full bg-slate-950/80">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.value}%` }}
                transition={{ duration: 0.7, delay: 0.05 * index }}
                className="h-4 rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500"
              />
            </div>
            <div className="w-12 text-sm font-semibold text-white">{item.value}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}
