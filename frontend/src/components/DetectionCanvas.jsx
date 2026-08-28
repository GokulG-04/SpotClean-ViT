import React, { useEffect, useRef, useState } from 'react';

export default function DetectionCanvas({
  imageUrl,
  nativeWidth,
  nativeHeight,
  detections,
  selectedIdx,
  setSelectedIdx,
  isSimulating,
  nozzlePos,
  isSpraying,
}) {
  const containerRef = useRef(null);
  const [displayDim, setDisplayDim] = useState({ width: 0, height: 0 });

  const updateDimensions = () => {
    if (containerRef.current) {
      setDisplayDim({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight,
      });
    }
  };

  useEffect(() => {
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [imageUrl]);

  const scaleX = displayDim.width / (nativeWidth || 1);
  const scaleY = displayDim.height / (nativeHeight || 1);

  return (
    <div className="relative h-[520px] overflow-hidden rounded-2xl border border-white/10 bg-[var(--panel-strong)] shadow-glow">
      {imageUrl ? (
        <div ref={containerRef} className="relative h-full w-full">
          <img
            src={`http://localhost:8000${imageUrl}`}
            alt="Uploaded cloth"
            className="h-full w-full object-contain"
            onLoad={updateDimensions}
          />

          {detections.map((det, idx) => {
            const bx1 = det.bbox.x1 * scaleX;
            const by1 = det.bbox.y1 * scaleY;
            const bw = (det.bbox.x2 - det.bbox.x1) * scaleX;
            const bh = (det.bbox.y2 - det.bbox.y1) * scaleY;
            const isSelected = idx === selectedIdx;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                style={{ left: `${bx1}px`, top: `${by1}px`, width: `${bw}px`, height: `${bh}px` }}
                className={`absolute cursor-pointer border-2 transition-all ${
                  isSelected ? 'border-amber-300 bg-amber-300/10' : 'border-cyan-400 bg-cyan-400/10'
                }`}
              >
                <span className="absolute -top-7 left-0 rounded-md border border-white/10 bg-slate-950/90 px-2 py-1 text-xs text-cyan-200 shadow-lg">
                  {det.class_name} ({Math.round(det.confidence * 100)}%)
                </span>
                <span
                  style={{
                    left: `${(det.center.x - det.bbox.x1) * scaleX}px`,
                    top: `${(det.center.y - det.bbox.y1) * scaleY}px`,
                  }}
                  className="absolute -ml-1 -mt-1 h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_16px_rgba(251,113,133,0.8)]"
                />
              </button>
            );
          })}

          {isSimulating && (
            <div
              style={{
                left: `${nozzlePos.x * scaleX}px`,
                top: `${nozzlePos.y * scaleY}px`,
              }}
              className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-75 ease-out"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/70 bg-slate-950/70 shadow-lg">
                <div className="h-3 w-3 rounded-full bg-cyan-300" />
              </div>
              {isSpraying && (
                <div className="absolute left-1/2 top-1/2 h-20 w-14 -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-300/60 via-cyan-300/20 to-transparent blur-[1px] animate-pulse" />
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="flex h-full items-center justify-center px-6 text-center text-sm text-slate-400">
          Upload a fabric image to begin analysis.
        </div>
      )}
    </div>
  );
}
