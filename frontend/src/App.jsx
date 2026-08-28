import React, { useState } from 'react';
import { Activity, BarChart3, Info, LayoutDashboard } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import ModelInfo from './pages/ModelInfo';
import About from './pages/About';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'history', label: 'History', icon: Activity },
  { id: 'model', label: 'Model Info', icon: BarChart3 },
  { id: 'about', label: 'About', icon: Info },
];

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'history':
        return <History />;
      case 'model':
        return <ModelInfo />;
      case 'about':
        return <About />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_36%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] text-slate-100">
      <header className="border-b border-white/5 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Smart Stain Detection System</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">Targeted fabric analysis and spray guidance</h1>
          </div>
          <nav className="flex flex-wrap gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                    isActive
                      ? 'border-cyan-400/40 bg-cyan-400/15 text-cyan-100'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        {renderPage()}
      </main>
    </div>
  );
}
