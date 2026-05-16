'use client';

import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string;
  trend: string;
  accent: string;
}

export function StatsCard({ title, value, trend, accent }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card rounded-[2rem] border-white/10 p-6 shadow-soft"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{title}</p>
          <h3 className="mt-4 text-3xl font-semibold text-white">{value}</h3>
        </div>
        <div className={`grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br ${accent} text-white shadow-xl`}>
          %
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-400">{trend}</p>
    </motion.div>
  );
}
