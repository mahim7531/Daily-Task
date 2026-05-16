import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'ghost';
  size?: 'default' | 'sm';
}

const variantClasses = {
  default: 'bg-gradient-to-r from-violet-500 to-sky-500 text-white shadow-soft hover:scale-[1.01]',
  secondary: 'bg-white/8 text-slate-100 border border-white/10 hover:bg-white/12',
  ghost: 'bg-transparent text-slate-200 hover:bg-white/5',
};

const sizeClasses = {
  default: 'h-12 px-6',
  sm: 'h-10 px-4 text-sm',
};

export function Button({ variant = 'default', size = 'default', className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-2xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    />
  );
}
