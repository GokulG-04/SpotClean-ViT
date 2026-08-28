import React from 'react';

export default function ModelInfo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-5 shadow-glow">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Model</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">YOLO-based stain detector</h2>
        <p className="mt-4 text-sm leading-6 text-slate-300">
          The backend defaults to mock detections, but it can switch to a custom YOLOv8 model saved under backend/models/stain_yolo.pt.
        </p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-5 shadow-glow">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Classes</p>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-200">
          {['coffee', 'oil', 'mud', 'sauce', 'ink', 'turmeric', 'paint'].map((label) => (
            <li key={label} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
