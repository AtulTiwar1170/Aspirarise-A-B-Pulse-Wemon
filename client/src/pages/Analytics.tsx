import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  Thermometer, MousePointer2, GitBranch, Filter,
  ArrowRight, Sparkles, MoreVertical,
  Zap, Target, Download, RefreshCcw, BarChart, Activity
} from 'lucide-react';
import { motion } from 'framer-motion';
import { DataService } from '../services/dataService';
import { useProject } from '../context/ProjectContext';
import { CONFIG } from '../config';
import AIInsights from '../components/AIInsights';
import HeatmapOverlay from '../components/HeatmapOverlay';

const Analytics: React.FC = () => {
  const { userId } = useParams();
  const { activeProjectId } = useProject();
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname.split('/').pop() || 'heatmaps';

  const [journeys, setJourneys] = useState<any[]>([]);
  const [heatmapPoints, setHeatmapPoints] = useState<any[]>([]);
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!activeProjectId) return;

    const controller = new AbortController();
    const fetchData = async () => {
      try {
        setLoading(true);
        const [dashRes, journeysRes, heatmapRes] = await Promise.all([
          DataService.getDashboardStats(activeProjectId, controller.signal),
          currentPath === 'journeys' ? DataService.getJourneys(activeProjectId, controller.signal) : Promise.resolve({ data: [] }),
          currentPath === 'heatmaps' ? DataService.getHeatmap('home', activeProjectId, controller.signal) : Promise.resolve({ data: [] })
        ]);

        setStats(dashRes.data?.stats || []);
        if (currentPath === 'journeys') setJourneys(journeysRes.data || []);
        if (currentPath === 'heatmaps') setHeatmapPoints(heatmapRes.data || []);
      } catch (error: any) {
        if (error.name === 'CanceledError' || error.name === 'AbortError') return;
        console.error('Failed to fetch analytics:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    return () => controller.abort();
  }, [currentPath, activeProjectId]);

  const handleRefresh = () => {
    if (!activeProjectId) return;
    setLoading(true);
    // This will trigger the effect as we are just refreshing the existing state
    // but to be explicit we can call fetchData again if we restructure.
    // For now, let's just re-fetch manually.
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        const [dashRes, journeysRes, heatmapRes] = await Promise.all([
          DataService.getDashboardStats(activeProjectId, controller.signal),
          currentPath === 'journeys' ? DataService.getJourneys(activeProjectId, controller.signal) : Promise.resolve({ data: [] }),
          currentPath === 'heatmaps' ? DataService.getHeatmap('home', activeProjectId, controller.signal) : Promise.resolve({ data: [] })
        ]);
        setStats(dashRes.data?.stats || []);
        if (currentPath === 'journeys') setJourneys(journeysRes.data || []);
        if (currentPath === 'heatmaps') setHeatmapPoints(heatmapRes.data || []);
      } catch (error: any) {
        console.error('Manual refresh failed:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  };

  const handleGenerateMatrix = () => {
    if (!activeProjectId) return;
    const token = localStorage.getItem('token');
    window.open(`${CONFIG.API_BASE_URL}/analytics/export?projectId=${activeProjectId}&token=${token}`, '_blank');
  };

  const tabs = [
    { id: 'heatmaps', name: 'Heatmaps', icon: Thermometer, desc: 'Interaction density' },
    { id: 'engagement', name: 'Engagement', icon: MousePointer2, desc: 'Conversion flow' },
    { id: 'journeys', name: 'Journeys', icon: GitBranch, desc: 'Traversal logs' },
    { id: 'reports', name: 'AI Insights', icon: Sparkles, desc: 'Automated analysis' },
  ];

  const renderContent = () => {
    switch (currentPath) {
      case 'heatmaps':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <HeatmapOverlay points={heatmapPoints} />
          </motion.div>
        );
      case 'engagement':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-24 flex flex-col items-center justify-center bg-muted/5 border border-dashed border-border rounded-3xl text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6">
              <BarChart size={32} />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-foreground">Engagement Monitor Standby</h2>
            <p className="text-[11px] font-bold text-muted-foreground/60 max-w-sm mt-2 uppercase tracking-widest">Gathering real-time interaction telemetry Analysis available in 24h</p>
          </motion.div>
        );
      case 'journeys':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center">
                  <GitBranch size={18} />
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-foreground/80">Traversal Ledger</h2>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30">User Path Logic</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-6 py-2 bg-muted/50 hover:bg-muted border border-border rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">
                  <Filter size={14} /> Refine
                </button>
                <button className="flex items-center gap-2 px-8 py-2 bg-accent text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent/90 transition-all shadow-lg shadow-accent/20">
                  <Download size={14} /> Export
                </button>
              </div>
            </div>

            {loading ? (
              <div className="grid gap-3">
                {[1, 2, 3, 4].map(i => <div key={i} className="h-20 bg-card animate-pulse rounded-2xl border border-border" />)}
              </div>
            ) : (
              <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Node Identity</th>
                      <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Signal Path</th>
                      <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 text-center">Duration</th>
                      <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 text-center">Outcome</th>
                      <th className="px-8 py-4 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {journeys.length === 0 ? (
                      <tr><td colSpan={5} className="px-8 py-20 text-center font-bold text-[10px] uppercase tracking-widest text-muted-foreground/40">No traversal logs detected in current cycle</td></tr>
                    ) : (
                      journeys.map((j, idx) => (
                        <motion.tr
                          key={j.id}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.03 }}
                          className="hover:bg-muted/30 transition-all group cursor-pointer"
                        >
                          <td className="px-8 py-5 font-bold text-foreground/80">{j.user}</td>
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-2">
                              {j.steps.map((step: string, i: number) => (
                                <React.Fragment key={i}>
                                  <span className="bg-muted border border-border px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{step}</span>
                                  {i < j.steps.length - 1 && <ArrowRight size={10} className="text-muted-foreground/20" />}
                                </React.Fragment>
                              ))}
                            </div>
                          </td>
                          <td className="px-8 py-5 text-[10px] font-bold text-muted-foreground/40 text-center uppercase tracking-tighter">{j.time}</td>
                          <td className="px-8 py-5 text-center">
                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest shadow-sm border ${j.result === 'Converted' ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/20 shadow-emerald-500/5' : 'bg-muted/30 text-muted-foreground border-border shadow-sm'
                              }`}>
                              {j.result}
                            </span>
                          </td>
                          <td className="px-8 py-5 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 bg-muted border border-border hover:bg-card rounded-lg transition-all">
                              <MoreVertical size={14} className="text-muted-foreground" />
                            </button>
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        );
      case 'reports':
        return <AIInsights />;
      default:
        return <HeatmapOverlay points={heatmapPoints} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20 p-4 lg:p-0">
      {/* 1. Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-accent/10 border border-accent/20 text-accent px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest">
              Intelligence Engine
            </span>
            <div className="flex items-center gap-1.5 ml-2">
              <div className="w-1.5 h-1.5 bg-accent/40 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Telemetry Analysis</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Analytical <span className="text-accent underline decoration-2 underline-offset-8">Pulse</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleRefresh}
            className="p-2.5 bg-muted/50 border border-border hover:border-accent/30 rounded-xl transition-all"
            disabled={loading}
          >
            <RefreshCcw size={18} className={`text-muted-foreground ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button 
            onClick={handleGenerateMatrix}
            className="bg-accent text-white px-8 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent/90 shadow-lg shadow-accent/20 flex items-center gap-2 group transition-all"
          >
            Generate Matrix <Download size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </motion.div>

      {/* 2. Top-Level High-Density Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(stats.length > 0 ? stats.slice(0, 3) : [
          { label: 'Intelligence Scan', value: '0', change: '0%' },
          { label: 'Active Telemetry', value: '0', change: '0%' },
          { label: 'Pulse Frequency', value: '0', change: '0%' }
        ]).map((m, i) => {
          const Icon = m.iconName === 'Activity' ? Activity : m.iconName === 'Target' ? Target : Zap;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border p-6 rounded-2xl flex items-center justify-between group overflow-hidden relative shadow-sm hover:bg-muted/5 transition-all"
            >
              <div className="relative z-10 space-y-1">
                <p className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">{m.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight text-foreground">{m.value}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border border-accent/20 bg-accent/10 text-accent`}>
                    {m.change}
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-muted/20 flex items-center justify-center transition-all group-hover:bg-accent group-hover:text-white relative z-10 border border-border">
                <Icon size={20} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 3. High-Precision Navigation */}
      <div className="bg-card border border-border p-1.5 rounded-2xl shadow-sm flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => navigate(`/${userId}/Analytics/${tab.id}`)}
            className={`flex-1 min-w-[150px] flex items-center gap-3 px-6 py-3 rounded-xl transition-all relative group shadow-none ${currentPath === tab.id ? 'bg-muted/10 border border-accent/20 text-accent' : 'text-muted-foreground/40 hover:bg-muted/5 hover:text-foreground/60 border border-transparent'
              }`}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${currentPath === tab.id ? 'bg-accent text-white' : 'bg-muted/20 group-hover:bg-accent/5 group-hover:text-accent border border-border'
              }`}>
              <tab.icon size={16} />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-widest">{tab.name}</p>
              <p className="text-[8px] font-bold opacity-30 whitespace-nowrap uppercase tracking-tighter">{tab.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {/* 4. Core Visualization Node */}
      <div className="min-h-[550px] bg-card border border-border rounded-3xl p-8 shadow-sm overflow-hidden relative transition-all hover:bg-muted/5">
        <div className="absolute top-0 right-0 p-10 opacity-[0.02] pointer-events-none">
          <Zap size={300} />
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

export default Analytics;
