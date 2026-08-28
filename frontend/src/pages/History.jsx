import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { deleteHistoryItem, fetchHistory } from '../services/api';

export default function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    fetchHistory()
      .then((data) => {
        if (alive) setItems(data);
      })
      .catch(() => {
        if (alive) setItems([]);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const removeItem = async (id) => {
    await deleteHistoryItem(id);
    setItems((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-4 shadow-glow">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">History</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">Previous detections</h2>
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-slate-400">Loading history...</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-slate-400">No stored detections yet.</p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold text-white">{item.stain_class}</p>
                <p className="text-xs text-slate-400">{new Date(item.timestamp).toLocaleString()}</p>
                <p className="mt-1 text-sm text-slate-300">{item.treatment} · {item.size_category} · {item.spray_duration}s</p>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-slate-200 transition hover:bg-rose-500/15 hover:text-rose-200"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
