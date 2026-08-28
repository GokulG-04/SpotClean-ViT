import React from 'react';

export default function About() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-5 shadow-glow">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">About</p>
      <h2 className="mt-2 text-2xl font-semibold text-white">Project overview</h2>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
        This interface demonstrates a stain detection workflow with image upload, model inference, annotated results, treatment guidance,
        and a spray simulation that mirrors the backend recommendations.
      </p>
    </div>
  );
}
