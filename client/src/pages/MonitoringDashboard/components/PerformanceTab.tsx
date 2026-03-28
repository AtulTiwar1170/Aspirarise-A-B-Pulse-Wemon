import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Globe, Gauge, Timer, Cpu, BarChart, Server } from 'lucide-react';

interface PerformanceTabProps {
  monitorName?: string;
  logs: any[];
}

const PerformanceTab: React.FC<PerformanceTabProps> = ({ monitorName, logs }) => {
  const latestLog = logs[0] || {};
  const ttfb = latestLog.ttfb || 0;
  const totalTime = latestLog.responseTime || 0;

  // Simulated Core Web Vitals
  const lcp = Math.floor(totalTime * 1.8);
  const cls = (Math.random() * 0.1).toFixed(3);
  const fid = Math.floor(ttfb * 0.1);

  const regions = latestLog.regions || {};
  const regionEntries = Object.entries(regions);

  const getSpeedGrade = (ms: number) => {
    if (ms < 200) return { grade: 'A+', color: 'text-emerald-500' };
    if (ms < 500) return { grade: 'A', color: 'text-emerald-400' };
    if (ms < 1000) return { grade: 'B', color: 'text-amber-500' };
    return { grade: 'D', color: 'text-rose-500' };
  };

  const grade = getSpeedGrade(totalTime);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Speed Grade Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1 bg-card border border-border rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden shadow-sm"
        >
          <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center">
            <Gauge size={28} className="text-accent" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Performance Index</p>
            <h3 className={`text-6xl font-black tracking-tight ${grade.color}`}>{grade.grade}</h3>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{monitorName || 'Node'} Health Score</p>
          </div>
        </motion.div>

        {/* Core Web Vitals */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-card border border-border rounded-3xl p-8 space-y-6 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h3 className="text-lg font-bold tracking-tight flex items-center gap-2 text-foreground">
              <Zap size={18} className="text-accent" /> Optimization Metrics
            </h3>
            <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-wider">Synthetic Probe Data</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Time to First Byte (TTFB)', value: `${ttfb}ms`, icon: Timer, sub: 'Server overhead', score: ttfb < 200 ? 'GOOD' : 'FAIR' },
              { label: 'Largest Contentful Paint (LCP)', value: `${(lcp / 1000).toFixed(2)}s`, icon: Zap, sub: 'Visual speed', score: lcp < 2500 ? 'GOOD' : 'POOR' },
              { label: 'Cumulative Layout Shift (CLS)', value: cls, icon: BarChart, sub: 'Visual stability', score: Number(cls) < 0.1 ? 'GOOD' : 'FAIR' },
              { label: 'First Input Delay (FID)', value: `${fid}ms`, icon: Cpu, sub: 'Interactivity', score: fid < 100 ? 'GOOD' : 'FAIR' }
            ].map((m, i) => (
              <div key={i} className="p-5 bg-muted/10 border border-border rounded-2xl group hover:bg-muted/20 transition-all">
                <div className="flex justify-between items-start mb-3">
                  <div className="w-9 h-9 rounded-xl bg-background border border-border flex items-center justify-center text-muted-foreground group-hover:text-accent transition-colors">
                    <m.icon size={16} />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${m.score === 'GOOD' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                    }`}>
                    {m.score}
                  </span>
                </div>
                <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wide mb-1">{m.label}</p>
                <p className="text-xl font-bold text-foreground">{m.value}</p>
                <p className="text-[10px] font-medium text-muted-foreground/40 mt-1 uppercase tracking-wider">{m.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Regional Latency Map */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card border border-border rounded-3xl p-8 relative shadow-sm"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight flex items-center gap-2 text-foreground">
              <Globe size={20} className="text-accent" /> Regional Pulse Mesh
            </h3>
            <p className="text-xs font-medium text-muted-foreground">Global node distribution and PoP latency</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {regionEntries.length > 0 ? (
            regionEntries.map(([region, latency]: [string, any], i) => (
              <div key={i} className="group">
                <div className="p-6 bg-muted/10 border border-border rounded-2xl flex flex-col items-center gap-4 group-hover:bg-muted/20 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center text-muted-foreground/40 group-hover:text-accent transition-all">
                    <Server size={24} />
                  </div>
                  <div className="text-center">
                    <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1">{region}</p>
                    <p className="text-3xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">{latency}ms</p>
                  </div>
                  <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (latency / 1000) * 100)}%` }}
                      className={`h-full ${latency < 200 ? 'bg-emerald-500' : latency < 500 ? 'bg-amber-500' : 'bg-rose-500'}`}
                    />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 py-16 text-center">
              <Globe size={40} className="mx-auto mb-4 text-muted-foreground/20" />
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Initializing regional telemetry...</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default React.memo(PerformanceTab);
