import React from 'react';

export default function StatusPanel({ title, value, tone = 'text-slate-100' }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-4 shadow-glow">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{title}</p>
      <p className={`mt-2 text-xl font-semibold ${tone}`}>{value}</p>
    </div>
  );
}
