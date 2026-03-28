import React from 'react';
import { Globe, Shield, Cpu, Activity } from 'lucide-react';

interface GlobalHealthProps {
  monitors: any[];
  logs: any[];
}

const GlobalHealth: React.FC<GlobalHealthProps> = ({ monitors, logs }) => {
  // Calculate real metrics
  const activeNodes = monitors.length;
  
  // Enterprise calculations
  const totalTtfb = logs.reduce((acc, l) => acc + (l.ttfb || 0), 0);
  const avgTtfb = logs.length > 0 ? Math.round(totalTtfb / logs.length) : 0;
  
  const sslHealthyCount = monitors.filter(m => {
    if (!m.sslExpiry) return false;
    const daysLeft = Math.ceil((new Date(m.sslExpiry).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return daysLeft > 30;
  }).length;
  const sslHealthScore = monitors.length > 0 ? Math.round((sslHealthyCount / monitors.length) * 100) : 100;

  const metrics = [
    { label: 'Probes Active', value: `${activeNodes} nodes`, icon: Globe, color: 'text-accent' },
    { label: 'Avg TTFB', value: `${avgTtfb}ms`, icon: Cpu, color: 'text-blue-500' },
    { label: 'SSL Integrity', value: `${sslHealthScore}%`, icon: Shield, color: 'text-emerald-500' },
    { label: 'Signal Status', value: monitors.some(m => m.status === 'offline') ? 'Degraded' : 'Stable', icon: Activity, color: monitors.some(m => m.status === 'offline') ? 'text-amber-500' : 'text-blue-400' },
  ];

  const infrastructureEvents = logs.slice(0, 3).map(log => ({
    title: log.monitorName || 'NODE',
    status: log.status.toUpperCase(),
    time: new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    warning: log.status !== 'online'
  }));

  return (
    <div className="bg-card border border-border/50 rounded-[2rem] p-8 shadow-sm relative overflow-hidden group/health h-full transition-all">
      <div className="flex items-center gap-4 border-b border-border/30 pb-6 mb-6 relative z-10">
        <div className="w-12 h-12 bg-accent/5 border border-accent/10 rounded-2xl flex items-center justify-center text-accent">
          <Cpu size={24} />
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-tight text-foreground/80 text-balance">Infrastructure Feed</h2>
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30 mt-1">Global Health Telemetry</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 relative z-10">
        {metrics.map((metric, i) => (
          <div key={i} className="p-5 bg-muted/5 border border-border/30 rounded-2xl flex flex-col gap-4 hover:bg-muted/10 transition-all group/metric">
            <div className={`p-2.5 w-fit rounded-xl bg-background border border-border/50 ${metric.color} shadow-sm group-hover/metric:scale-110 transition-transform`}>
              <metric.icon size={18} />
            </div>
            <div>
              <p className="text-[9px] font-bold text-muted-foreground/30 uppercase tracking-[0.2em] mb-1.5">{metric.label}</p>
              <p className="text-lg font-bold text-foreground/80 tracking-tight text-balance">{metric.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-5 bg-muted/10 border border-border/30 rounded-2xl relative z-10">
         <div className="flex items-center justify-between">
            <p className="text-[9px] font-bold text-muted-foreground/30 uppercase tracking-[0.2em]">Regional Status Node Map</p>
            <div className="flex gap-5">
               {[
                 { id: 'US', color: 'bg-emerald-500' },
                 { id: 'EU', color: 'bg-emerald-500' },
                 { id: 'AS', color: 'bg-emerald-500' }
               ].map(reg => (
                 <div key={reg.id} className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 ${reg.color} rounded-full ring-4 ring-emerald-500/10`} />
                    <span className="text-[9px] font-black text-muted-foreground/50 uppercase tracking-widest">{reg.id}</span>
                 </div>
               ))}
            </div>
         </div>
      </div>

      <div className="mt-8 space-y-5 relative z-10">
         <div className="flex items-center justify-between">
            <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground/30 ml-1">Live Event Stream</h4>
            <div className="flex gap-1.5 px-2">
               <span className="w-1 h-1 bg-accent/40 rounded-full animate-pulse" />
               <span className="w-1.5 h-1.5 bg-accent/60 rounded-full animate-pulse delay-150" />
            </div>
         </div>
         <div className="space-y-3">
            {infrastructureEvents.length > 0 ? infrastructureEvents.map((event, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-muted/5 rounded-[1.25rem] border border-border/30 hover:bg-muted/10 transition-all group/event">
                <div className="flex items-center gap-4">
                  <div className={`w-1.5 h-1.5 rounded-full ${event.warning ? 'bg-amber-500 shadow-lg shadow-amber-500/20' : 'bg-emerald-500 shadow-lg shadow-emerald-500/20'}`} />
                  <span className="text-xs font-bold text-foreground/60 group-hover/event:text-foreground transition-colors">{event.title}</span>
                </div>
                <div className="text-right">
                  <span className={`text-[9px] font-bold uppercase tracking-[0.2em] ${event.warning ? 'text-amber-500' : 'text-emerald-500'}`}>{event.status}</span>
                  <p className="text-[8px] font-bold text-muted-foreground/30 uppercase tracking-tighter mt-1">{event.time}</p>
                </div>
              </div>
            )) : (
              <p className="text-[10px] text-muted-foreground/20 font-bold uppercase tracking-[0.3em] text-center py-8">Awaiting Initial Signal Batch...</p>
            )}
         </div>
      </div>

      <button className="mt-8 w-full py-3.5 bg-muted border border-border text-muted-foreground hover:text-accent hover:border-accent/40 hover:bg-muted/80 font-bold text-xs uppercase tracking-widest rounded-xl transition-all active:scale-[0.98]">
        System Diagnostics
      </button>
    </div>
  );
};

export default React.memo(GlobalHealth);
