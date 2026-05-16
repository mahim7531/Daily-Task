import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className="space-y-2 text-left">
      {label ? <label className="text-sm font-medium text-slate-300">{label}</label> : null}
      <input
        className={`w-full rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm text-slate-100 shadow-soft outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-600/80 ${className}`}
        {...props}
      />
    </div>
  );
}
