import React from 'react';
import { Upload } from 'lucide-react';

export default function ImageUploader({ file, loading, onFileChange, onUpload }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-4 shadow-glow backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">Input</p>
          <h2 className="mt-1 text-lg font-semibold text-white">Upload a fabric image</h2>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          JPEG, PNG, WebP
        </span>
      </div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <input
          type="file"
          accept="image/*"
          onChange={onFileChange}
          className="block w-full rounded-xl border border-dashed border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-400 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-950 hover:file:bg-cyan-300"
        />
        <button
          disabled={!file || loading}
          onClick={onUpload}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Upload size={16} />
          {loading ? 'Analyzing...' : 'Run analysis'}
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-400">
        {file ? `Selected: ${file.name}` : 'Choose an image to start stain detection.'}
      </p>
    </div>
  );
}
