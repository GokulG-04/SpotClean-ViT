import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { checkHealth, detectStain } from '../services/api';
import AnalysisPanel from '../components/AnalysisPanel';
import DetectionCanvas from '../components/DetectionCanvas';
import ImageUploader from '../components/ImageUploader';
import SpraySimulation from '../components/SpraySimulation';
import StatusPanel from '../components/StatusPanel';

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [health, setHealth] = useState(null);

  const [isSimulating, setIsSimulating] = useState(false);
  const [isSpraying, setIsSpraying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [nozzlePos, setNozzlePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let alive = true;
    checkHealth()
      .then((result) => {
        if (alive) setHealth(result);
      })
      .catch(() => {
        if (alive) setHealth({ status: 'offline' });
      });
    return () => {
      alive = false;
    };
  }, []);

  const handleFileChange = (event) => {
    if (event.target.files?.[0]) {
      setFile(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const result = await detectStain(file);
      setData(result);
      setSelectedIdx(0);
      resetSimulation();
    } catch (error) {
      alert('Error analyzing image. Ensure the backend is reachable.');
    } finally {
      setLoading(false);
    }
  };

  const activeDetection = data?.detections?.[selectedIdx];

  const startSimulation = () => {
    if (!activeDetection) return;
    setIsSimulating(true);
    setProgress(0);
    setIsSpraying(false);
    setNozzlePos({ x: 0, y: 0 });

    const targetX = activeDetection.center.x;
    const targetY = activeDetection.center.y;
    let step = 0;

    const moveInterval = setInterval(() => {
      step += 1;
      setNozzlePos({
        x: (targetX / 20) * step,
        y: (targetY / 20) * step,
      });

      if (step >= 20) {
        clearInterval(moveInterval);
        setIsSpraying(true);
        runSprayCycle(activeDetection.spray_duration);
      }
    }, 30);
  };

  const runSprayCycle = (durationSec) => {
    const totalMs = durationSec * 1000;
    const intervalMs = 50;
    let elapsed = 0;

    const sprayInterval = setInterval(() => {
      elapsed += intervalMs;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      setProgress(pct);

      if (elapsed >= totalMs) {
        clearInterval(sprayInterval);
        setIsSpraying(false);
      }
    }, intervalMs);
  };

  const resetSimulation = () => {
    setIsSimulating(false);
    setIsSpraying(false);
    setProgress(0);
    setNozzlePos({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-4 shadow-glow md:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Overview</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">Fabric stain targeting workflow</h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
              {health?.status === 'online' ? (
                <CheckCircle2 size={14} className="text-emerald-400" />
              ) : (
                <AlertCircle size={14} className="text-amber-300" />
              )}
              Backend {health?.status === 'online' ? 'online' : 'offline'}
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
            Upload a clothing image, inspect the detection overlay, and trigger the treatment simulation for the selected stain.
          </p>
        </div>
        <StatusPanel
          title="Mode"
          value={health?.model_loaded ? 'YOLO inference' : 'Mock inference'}
          tone={health?.model_loaded ? 'text-emerald-300' : 'text-amber-300'}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.9fr)]">
        <div className="space-y-4">
          <DetectionCanvas
            imageUrl={data?.image_url}
            nativeWidth={data?.image_width}
            nativeHeight={data?.image_height}
            detections={data?.detections || []}
            selectedIdx={selectedIdx}
            setSelectedIdx={setSelectedIdx}
            isSimulating={isSimulating}
            nozzlePos={nozzlePos}
            isSpraying={isSpraying}
          />
          <ImageUploader file={file} loading={loading} onFileChange={handleFileChange} onUpload={handleUpload} />
        </div>

        <div className="space-y-4">
          <AnalysisPanel detection={activeDetection} />
          <SpraySimulation
            hasDetection={!!activeDetection}
            isSimulating={isSimulating}
            isSpraying={isSpraying}
            progress={progress}
            onStart={startSimulation}
            onReset={resetSimulation}
          />
          {data && (
            <div className="rounded-2xl border border-white/10 bg-[var(--panel)] p-4 text-sm text-slate-300 shadow-glow">
              Detected {data.count} stain{data.count === 1 ? '' : 's'} in an image sized {data.image_width} x {data.image_height}.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
