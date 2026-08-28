import React from 'react';

export default function AnalysisPanel({ detection }) {
  if (!detection) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-4 text-sm text-slate-400">
        No detection selected yet.
      </div>
    );
  }

  const rows = [
    ['Class', detection.class_name],
    ['Confidence', `${(detection.confidence * 100).toFixed(1)}%`],
    ['Center', `(${detection.center.x}, ${detection.center.y})`],
    ['Area', `${detection.area} px²`],
    ['Size', detection.size_category],
    ['Treatment', detection.treatment],
    ['Spray duration', `${detection.spray_duration}s`],
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-4 shadow-glow">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300/80">Analysis</h3>
      <dl className="space-y-3 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-start justify-between gap-4 border-b border-white/5 pb-2 last:border-0 last:pb-0">
            <dt className="text-slate-400">{label}</dt>
            <dd className="text-right text-slate-100">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
