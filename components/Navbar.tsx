'use client';

import { useEffect, useState } from 'react';
import { Bell, ChevronDown, Moon, SunMedium } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    const dark = stored ? stored === 'dark' : true;
    setIsDark(dark);
    document.documentElement.classList.toggle('dark', dark);
  }, []);

  const handleToggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    window.localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <div className="mb-8 flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-slate-950/65 p-6 shadow-soft backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Welcome back, Alex</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Your productivity hub</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">Manage every task with clarity, see progress at a glance, and stay in rhythm with your team.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button className="relative inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-900/80 text-slate-300 transition hover:bg-white/10">
          <Bell className="h-5 w-5" />
          <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-rose-500 shadow-glow" />
        </button>

        <Button variant="secondary" size="sm" onClick={handleToggle}>
          {isDark ? <SunMedium className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
          {isDark ? 'Light' : 'Dark'}
        </Button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen((current) => !current)}
            className="flex items-center gap-3 rounded-3xl bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
          >
            <span className="grid h-10 w-10 place-items-center rounded-3xl bg-gradient-to-br from-violet-500 to-sky-500 text-white shadow-xl">A</span>
            <span className="text-left">
              <span className="block text-sm font-semibold">Alex Mercer</span>
              <span className="block text-xs text-slate-500">Task strategist</span>
            </span>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </button>
          {menuOpen ? (
            <div className="absolute right-0 z-20 mt-3 w-48 rounded-3xl border border-white/10 bg-slate-950/95 p-3 shadow-soft backdrop-blur-xl">
              <button className="w-full rounded-2xl px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/5">Profile</button>
              <button className="mt-2 w-full rounded-2xl px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/5">Settings</button>
              <button className="mt-2 w-full rounded-2xl px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/5">Sign out</button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
