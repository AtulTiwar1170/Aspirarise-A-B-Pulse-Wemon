import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Activity, Users, Flag, Target, Zap, BarChart3, Settings,
  ArrowRight, Sparkles, Layout, Clock,
  ExternalLink, Shield, Rocket
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONFIG } from '../config';
import { DataService } from '../services/dataService';
import { useProject } from '../context/ProjectContext';
import CreateProjectModal from '../components/CreateProjectModal';

const Dashboard: React.FC = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { activeProjectId, activeProject, projects, loading: projectLoading } = useProject();
  const [stats, setStats] = useState<any[]>([]);
  const [usage, setUsage] = useState<any>(null);
  const [pulseEvents, setPulseEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const iconMap: { [key: string]: React.ElementType } = {
    Activity: Activity,
    Users: Users,
    Flag: Flag,
    Target: Target,
    Zap: Zap,
    BarChart3: BarChart3,
    Settings: Settings
  };

  useEffect(() => {
    if (!activeProjectId) return;

    const controller = new AbortController();

    const fetchDashData = async () => {
      try {
        setLoading(true);
        const [statsRes, activityRes] = await Promise.all([
          DataService.getDashboardStats(activeProjectId, controller.signal),
          DataService.getRecentActivity(activeProjectId, controller.signal)
        ]);

        const mappedStats = (statsRes.data?.stats || []).map((stat: any) => ({
          ...stat,
          icon: iconMap[stat.iconName] || Zap,
        }));
        
        setStats(mappedStats);
        setUsage(statsRes.data?.usage);
        setPulseEvents(activityRes.data || []);
      } catch (err: any) {
        if (err.name === 'CanceledError' || err.name === 'AbortError') return;
        console.error('Dash load failed:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashData();
    return () => controller.abort();
  }, [activeProjectId]);

  const handleGlobalAnalytics = () => {
    navigate(`/${userId}/Analytics/heatmaps`);
  };

  const handleFullReport = () => {
    if (!activeProjectId) return;
    const token = localStorage.getItem('token');
    window.open(`${CONFIG.API_BASE_URL}/analytics/export?projectId=${activeProjectId}&token=${token}`, '_blank');
  };

  if (!projectLoading && projects.length === 0) {
    return <CreateProjectModal isMandatory onSuccess={() => window.location.reload()} onClose={() => { }} />;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20 p-4 lg:p-0">
      {/* 1. Header & Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-accent/10 border border-accent/20 text-accent px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest">
              {activeProject?.plan || 'Free'} Plan
            </span>
            <div className="flex items-center gap-1.5 ml-2">
               <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Infrastructure Live</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Aspirarise <span className="text-accent underline decoration-2 underline-offset-8">Pulse Dashboard</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => window.open(`${window.location.pathname.replace('/Dashboard', '/Monitoring')}`, '_blank')}
            className="group bg-muted/50 border border-border hover:border-accent/30 text-foreground px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all"
          >
            Infrastructure <Layout size={14} className="inline ml-2 text-muted-foreground group-hover:text-accent" />
          </button>
          <button 
            onClick={handleGlobalAnalytics}
            className="bg-accent text-white px-8 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent/90 shadow-lg shadow-accent/20 flex items-center gap-2 group transition-all"
          >
            Global Analytics <ExternalLink size={14} className="group-hover:translate-x-0.5" />
          </button>
        </div>
      </motion.div>

      {/* 2. Usage Metric Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {(usage ? [
          { label: 'Feature Flags', current: usage.flags.current, limit: usage.flags.limit, color: 'accent' },
          { label: 'Total Events', current: usage.events.current, limit: usage.events.limit, color: 'emerald-500' },
          { label: 'Sessions', current: usage.sessions.current, limit: usage.sessions.limit, color: 'blue-500' },
        ] : [
          { label: 'Feature Flags', current: 0, limit: 50, color: 'accent' },
          { label: 'Total Events', current: 0, limit: 100000, color: 'emerald-500' },
          { label: 'Sessions', current: 0, limit: 5000, color: 'blue-500' },
        ]).map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card border border-border p-6 rounded-2xl shadow-sm relative overflow-hidden group hover:bg-muted/5 transition-all"
          >
            <div className="flex justify-between items-end mb-4">
              <div>
                <p className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest mb-1">{m.label}</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold tracking-tight text-foreground">{m.current.toLocaleString()}</span>
                  <span className="text-[10px] text-muted-foreground/40 font-bold">/ {m.limit.toLocaleString()}</span>
                </div>
              </div>
              <div className="text-right">
                 <p className="text-[10px] font-bold text-accent uppercase tracking-widest">{Math.round((m.current / m.limit) * 100)}%</p>
                 <p className="text-[8px] font-bold text-muted-foreground/20 uppercase tracking-tighter">Usage</p>
              </div>
            </div>
            <div className="h-1.5 w-full bg-muted/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(m.current / m.limit) * 100}%` }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 + (i * 0.1) }}
                className={`h-full ${m.color === 'accent' ? 'bg-accent' : 
                  m.color === 'emerald-500' ? 'bg-emerald-500' : 'bg-blue-500 shadow-sm'}`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* 3. Performance Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -2 }}
            className="bg-card border border-border p-6 rounded-2xl shadow-sm flex items-center justify-between group transition-all hover:bg-muted/5"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-muted/20 border border-border flex items-center justify-center text-muted-foreground group-hover:bg-accent group-hover:text-white transition-all shadow-sm`}>
                <stat.icon size={20} />
              </div>
              {loading ? (
                <div className="h-6 w-16 bg-muted animate-pulse rounded-lg" />
              ) : (
                <div className="flex flex-col gap-0.5">
                  <span className="text-xl font-bold tracking-tight text-foreground">{stat.value}</span>
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded border w-fit uppercase tracking-widest ${
                    stat.change.startsWith('+') ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' : 
                    stat.change.startsWith('-') ? 'text-rose-500 bg-rose-500/10 border-rose-500/20' : 'text-accent bg-accent/10 border-accent/20'
                  }`}>
                    {stat.change} Delta
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-col items-end gap-1">
              <h3 className="text-muted-foreground/40 text-[9px] font-bold uppercase tracking-widest text-right">{stat.label}</h3>
              <div className="h-8 w-16 opacity-5 group-hover:opacity-30 transition-opacity">
                <div className="flex items-end justify-between h-full gap-0.5">
                  {[40, 70, 45, 90, 65, 80].map((h, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: idx * 0.05 + i * 0.1 }}
                      className={`w-full bg-accent rounded-t-sm`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 4. Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Visual - Experiment Lift */}
        <div className="lg:col-span-3 bg-card border border-border p-8 rounded-3xl relative overflow-hidden group/chart shadow-sm hover:bg-muted/5 transition-all">
          <div className="relative z-10 space-y-8">
            <div className="flex items-center justify-between border-b border-border/50 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent/5 border border-accent/10 text-accent flex items-center justify-center">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-foreground">Experiment Lift Analytics</h2>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 mt-1">Impact Verification</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 px-3 py-1 bg-muted/30 border border-border/50 rounded-full">
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/60">Live Feed</span>
              </div>
            </div>
  
            <div className="h-48 flex items-end gap-3 px-2">
              {[30, 50, 40, 80, 60, 95, 70, 85].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end gap-2 group/bar relative">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 1.2, delay: i * 0.05 }}
                    className="w-full bg-muted/20 border border-border/50 group-hover/bar:bg-accent/10 group-hover/bar:border-accent/30 rounded-lg transition-all"
                  />
                  <span className="text-[8px] font-bold text-center text-muted-foreground/20 uppercase tracking-tighter">P-{i + 1}</span>
                </div>
              ))}
            </div>
  
            <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-border/50 gap-6">
              <div className="flex items-center gap-8">
                <div className="space-y-1">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/30">Leader Variant</p>
                  <p className="text-xs font-bold text-foreground/70 uppercase tracking-widest">Variant B <span className="text-accent text-[9px] font-bold px-2 py-0.5 rounded-full ml-2">+12.4%</span></p>
                </div>
                <div className="h-8 w-px bg-border/50 hidden sm:block" />
                <div className="space-y-1">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/30">Confidence</p>
                  <p className="text-xs font-bold text-foreground/70 uppercase tracking-widest">99.8% Index</p>
                </div>
              </div>
              <button 
                onClick={handleFullReport}
                className="px-6 py-2 bg-muted/30 border border-border text-muted-foreground/60 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-accent/30 hover:text-accent transition-all"
              >
                Full Report
              </button>
            </div>
          </div>
        </div>

        {/* Pulse Feed (Activity) */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border p-6 rounded-3xl shadow-sm flex flex-col h-full min-h-[450px] hover:bg-muted/5 transition-all">
            <div className="flex items-center justify-between mb-6 border-b border-border/50 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-accent/5 border border-accent/10 text-accent rounded-xl flex items-center justify-center">
                   <Clock size={16} />
                </div>
                <div>
                  <h2 className="text-base font-bold tracking-tight text-foreground">Activity</h2>
                  <p className="text-[9px] font-bold text-muted-foreground/30 uppercase tracking-widest mt-0.5">Live Log</p>
                </div>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></div>
            </div>
  
            <div className="space-y-6 flex-1 relative">
              <div className="absolute left-[9px] top-2 bottom-2 w-px bg-muted px-[0.5px]" />
              <AnimatePresence mode="popLayout">
                {pulseEvents.map((event, i) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="relative pl-8"
                  >
                    <div className={`absolute left-0 top-1 w-5 h-5 rounded-lg border border-border bg-card flex items-center justify-center z-10 ${
                        event.type === 'optimization' ? 'text-accent' :
                        event.type === 'create' ? 'text-blue-500' : 'text-emerald-500'
                      }`}>
                      {event.type === 'optimization' ? <Sparkles size={10} /> :
                        event.type === 'create' ? <PlusIcon size={10} /> : <Zap size={10} />}
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-start">
                        <p className="text-[10px] font-bold text-foreground/60 uppercase tracking-widest">{event.flag}</p>
                        <span className="text-[8px] text-muted-foreground/30 font-bold uppercase">{event.time}</span>
                      </div>
                      <p className="text-[9px] text-muted-foreground/40 font-bold leading-relaxed uppercase tracking-tight">
                        <span className="text-foreground/40">{event.status}</span> by {event.user}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
  
            <button className="mt-8 w-full py-3 bg-muted/20 border border-border hover:border-accent/30 text-[9px] font-bold uppercase tracking-widest rounded-xl transition-all text-muted-foreground/40 hover:text-accent">
              View History
            </button>
          </div>
        </div>
      </div>

      {/* 5. Bottom Grid - Suggestions & Documentation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {[
          { title: 'SDK SENTINEL', desc: 'No integration errors detected. Latency batch within top 1% limit.', icon: Shield, color: 'indigo-500', action: 'System Health' },
          { title: 'NEXT VELOCITY', desc: 'System suggests Login Flow experiment. +8.2% Potential lift detected.', icon: Rocket, color: 'emerald-500', action: 'Initialize Pulse' },
          { title: 'DOCUMENTATION', desc: 'Master the engine protocols via our comprehensive technical hub.', icon: Layout, color: 'slate-500', action: 'Access Protocols' }
        ].map((card, i) => (
          <div key={i} className={`p-8 bg-card border border-border rounded-3xl flex flex-col justify-between group hover:border-accent/20 transition-all shadow-sm hover:bg-muted/5`}>
            <div className="space-y-5">
              <div className={`w-12 h-12 bg-muted/10 border border-border rounded-xl flex items-center justify-center text-muted-foreground/60 transition-all group-hover:bg-accent group-hover:text-white`}>
                <card.icon size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-foreground">{card.title}</h3>
                <p className="text-[10px] text-muted-foreground/40 font-bold mt-1.5 uppercase tracking-widest leading-relaxed">{card.desc}</p>
              </div>
            </div>
            <div className={`mt-8 text-[9px] font-bold uppercase tracking-widest text-accent flex items-center gap-2 group-hover:gap-4 transition-all`}>
              {card.action} <ArrowRight size={14} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PlusIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default Dashboard;
