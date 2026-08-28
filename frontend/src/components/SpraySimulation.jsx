import React from 'react';
import { Play, RotateCcw } from 'lucide-react';

export default function SpraySimulation({
  hasDetection,
  isSimulating,
  isSpraying,
  progress,
  onStart,
  onReset,
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-4 shadow-glow">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300/80">Simulation</h3>

      <div className="mb-4 flex gap-3">
        <button
          disabled={!hasDetection || isSimulating}
          onClick={onStart}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          <Play size={16} />
          Start simulation
        </button>
        <button
          onClick={onReset}
          className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-200 transition hover:bg-white/10"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {isSimulating && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-400">
            <span>{isSpraying ? 'Spraying agent' : 'Positioning nozzle'}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full bg-gradient-to-r from-cyan-400 to-sky-300 transition-all duration-100" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}
