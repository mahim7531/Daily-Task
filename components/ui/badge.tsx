import React from 'react';

interface BadgeProps {
  status: 'Low' | 'Medium' | 'High' | 'On Track' | 'At Risk' | 'Completed';
}

const badgeMap: Record<BadgeProps['status'], string> = {
  Low: 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/20',
  Medium: 'bg-amber-500/15 text-amber-200 border border-amber-500/20',
  High: 'bg-rose-500/15 text-rose-200 border border-rose-500/20',
  'On Track': 'bg-sky-500/15 text-sky-200 border border-sky-500/20',
  'At Risk': 'bg-fuchsia-500/15 text-fuchsia-200 border border-fuchsia-500/20',
  Completed: 'bg-emerald-400/15 text-emerald-100 border border-emerald-400/20',
};

export function Badge({ status }: BadgeProps) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${badgeMap[status]}`}>{status}</span>;
}
