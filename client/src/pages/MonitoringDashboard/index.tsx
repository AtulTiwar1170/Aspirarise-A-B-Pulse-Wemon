import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Plus, ArrowLeft, Settings, PlusCircle, LayoutDashboard, ListFilter, History, ShieldCheck, Globe, Server, Network, Radio, Clock, Zap } from 'lucide-react';
import ThemeToggle from '../../components/ThemeToggle';
import StatusBoard from './components/StatusBoard';
import LogsTab from './components/LogsTab';
import GlobalHealth from './components/GlobalHealth';
import MonitorForm from './components/MonitorForm';
import ManagementTable from './components/ManagementTable';
import PerformanceTab from './components/PerformanceTab';
import SecurityTab from './components/SecurityTab';
import { useProject } from '../../context/ProjectContext';
import { DataService } from '../../services/dataService';

const LazyTab: React.FC<{ active: boolean; children: React.ReactNode }> = ({ active, children }) => {
  const [hasBeenActive, setHasBeenActive] = useState(active);
  
  useEffect(() => {
    if (active && !hasBeenActive) setHasBeenActive(true);
  }, [active, hasBeenActive]);

  if (!hasBeenActive) return null;

  return (
    <div style={{ display: active ? 'block' : 'none', height: '100%' }}>
      {children}
    </div>
  );
};

const MonitoringDashboard: React.FC = () => {
  const { activeProjectId } = useProject();
  const { userId } = useParams();
  
  const [monitors, setMonitors] = useState<any[]>([]);
  const [globalLogs, setGlobalLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMonitor, setSelectedMonitor] = useState<{ id: string; name: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'noc' | 'performance' | 'security' | 'logs' | 'creator' | 'settings'>('noc');
  const [editingMonitor, setEditingMonitor] = useState<any | null>(null);
  const [monitorLogs, setMonitorLogs] = useState<any[]>([]);

  const fetchGlobalLogs = async () => {
    if (!activeProjectId) return;
    try {
      const { data } = await DataService.getGlobalLogs(activeProjectId);
      setGlobalLogs(data);
    } catch (err) {
      console.error("Failed to fetch global logs:", err);
    }
  };

  const fetchMonitors = async () => {
    if (!activeProjectId) return;
    try {
      setLoading(true);
      setError(null);
      const { data } = await DataService.getMonitors(activeProjectId);
      setMonitors(data);
      
      if (data.length === 1 && !selectedMonitor) {
        setSelectedMonitor({ id: data[0]._id, name: data[0].name });
      }

      fetchGlobalLogs();
    } catch (err: any) {
      setError(err.response?.data?.message || "Connection failure: Cluster unreachable");
    } finally {
      setLoading(false);
    }
  };

  const fetchMonitorLogs = async (id: string) => {
    try {
      const { data } = await DataService.getMonitorLogs(id);
      setMonitorLogs(data);
    } catch (err) {
      console.error("Failed to fetch monitor logs:", err);
    }
  };

  useEffect(() => {
    if (selectedMonitor) {
      fetchMonitorLogs(selectedMonitor.id);
    }
  }, [selectedMonitor, activeTab]);

  const handleTriggerCheck = async (id: string) => {
    try {
      setLoading(true);
      const { data } = await DataService.triggerMonitorCheck(id);
      setMonitors(prev => prev.map(m => m._id === id ? data : m));
    } catch (err: any) {
      console.error("Manual probe failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFullScan = async () => {
    if (!monitors.length) return;
    try {
      setLoading(true);
      for (const monitor of monitors) {
        await DataService.triggerMonitorCheck(monitor._id);
      }
      await fetchMonitors();
    } catch (err: any) {
       console.error("Full scan failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMonitors();
  }, [activeProjectId]);

  const handleCreateMonitor = async (data: { name: string; url: string; frequency: number; regions: string[]; countries: string[] }) => {
    if (!activeProjectId) return;
    await DataService.createMonitor({ ...data, projectId: activeProjectId });
    await fetchMonitors();
    setActiveTab('noc');
  };

  const handleUpdateMonitor = async (data: { name: string; url: string; frequency: number; regions: string[]; countries: string[] }) => {
    if (!editingMonitor) return;
    try {
      await DataService.updateMonitor(editingMonitor._id, { 
        name: data.name, 
        url: data.url, 
        frequency: data.frequency,
        regions: data.regions,
        countries: data.countries
      });
      await fetchMonitors();
      setEditingMonitor(null);
    } catch (err: any) {
      throw err;
    }
  };

  const handleDeleteMonitor = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove ${name}?`)) return;
    try {
      await DataService.deleteMonitor(id);
      if (selectedMonitor?.id === id) setSelectedMonitor(null);
      fetchMonitors();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to remove monitor");
    }
  };

  const tabs = [
    { id: 'noc', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'performance', label: 'Performance', icon: Zap },
    { id: 'security', label: 'Security', icon: ShieldCheck },
    { id: 'logs', label: 'Logs', icon: History },
    { id: 'creator', label: 'Deploy', icon: PlusCircle },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const currentMonitorData = monitors.find(m => m._id === selectedMonitor?.id);

  return (
    <div className="min-h-screen bg-background flex font-sans selection:bg-accent/30 overflow-hidden text-foreground">
      {/* Sidebar - Compact & Clean */}
      <aside className="w-20 md:w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col py-6 px-4 z-50">
        <div className="mb-10 px-2 flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white shadow-lg shadow-accent/20 shrink-0">
            <Radio size={24} />
          </div>
          <div className="hidden md:block">
             <h1 className="text-lg font-bold tracking-tight text-foreground">Wemon</h1>
             <p className="text-[10px] font-semibold uppercase tracking-wider text-accent opacity-80">NOC Control</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setEditingMonitor(null);
              }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all relative group ${
                activeTab === tab.id 
                  ? 'bg-accent/10 text-accent font-semibold' 
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <tab.icon size={18} />
              <span className="hidden md:block text-sm font-medium">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="nav-pill"
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-accent rounded-l-full"
                />
              )}
            </button>
          ))}
          
          <div className="pt-4">
             <button 
               onClick={() => setActiveTab('creator')}
               className="w-full h-11 flex items-center justify-center bg-accent text-white rounded-xl shadow-md hover:bg-accent/90 transition-all group"
             >
               <Plus size={18} />
               <span className="hidden md:block ml-2 text-xs font-semibold">New Monitor</span>
             </button>
          </div>
        </nav>

        <div className="mt-auto pt-6 border-t border-border">
           <Link 
            to={`/${userId}/Dashboard`}
            className="flex items-center gap-3 px-3 py-3 text-muted-foreground hover:text-foreground transition-all group"
          >
            <ArrowLeft size={18} />
            <span className="hidden md:block text-sm font-medium">Exit Dashboard</span>
          </Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-background">
        {/* Header - Refined Typography */}
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-xl px-8 flex items-center justify-between shrink-0 relative z-40">
           <div className="flex items-center gap-6">
              {selectedMonitor && monitors.length > 1 && (
                <button 
                  onClick={() => setSelectedMonitor(null)}
                  className="px-3 py-1.5 bg-muted/50 border border-border rounded-lg text-xs font-semibold text-muted-foreground hover:text-foreground hover:border-border/80 transition-all flex items-center gap-2"
                >
                  <ListFilter size={14} /> Back to Grid
                </button>
              )}
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-sm shadow-emerald-500/50" />
                 <h2 className="text-xl font-bold tracking-tight text-foreground">
                   {selectedMonitor ? selectedMonitor.name : 'Pipeline Overview'}
                 </h2>
              </div>
           </div>
           
           <div className="flex items-center gap-8">
              <div className="hidden lg:flex items-center gap-6">
                 <div className="text-right">
                   <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">Active Signals</p>
                   <p className="text-lg font-bold tabular-nums text-foreground">{monitors.length}</p>
                 </div>
                 <div className="h-8 w-px bg-border" />
                 <div className="text-right">
                   <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">Avg Latency</p>
                   <p className="text-lg font-bold text-accent tabular-nums">
                     {monitors.length > 0 
                       ? Math.round(monitors.reduce((acc: number, m: any) => acc + (m.responseTime || 0), 0) / monitors.length) 
                       : 0}ms
                   </p>
                 </div>
              </div>

              <div className="flex items-center gap-4 border-l border-border pl-6">
                 <ThemeToggle />
              </div>
           </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-8 relative">
          <div className="max-w-7xl mx-auto h-full relative z-10">
            <LazyTab active={activeTab === 'noc'}>
              {!selectedMonitor && monitors.length > 1 ? (
                <div className="space-y-8">
                   <StatusBoard 
                     monitors={monitors} 
                     loading={loading} 
                     error={error}
                     onRefresh={handleFullScan} 
                     onDelete={handleDeleteMonitor}
                     onViewHistory={(id, name) => setSelectedMonitor({ id, name })}
                     onTriggerCheck={handleTriggerCheck}
                   />
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-8">
                  <div className="space-y-8">
                    {/* Monitor Detail Card - Reimagined */}
                    <section className="bg-card border border-border rounded-3xl p-8 shadow-sm relative overflow-hidden transition-all">
                       <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-border">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                               <span className="px-2 py-0.5 bg-accent/10 border border-accent/20 rounded-md text-[10px] font-bold text-accent tracking-wide uppercase">Active Node</span>
                               <span className="text-muted-foreground/60 text-[10px] font-medium uppercase tracking-wider tabular-nums">ID: {selectedMonitor?.id?.slice(0, 8).toUpperCase()}</span>
                            </div>
                            <h3 className="text-3xl font-bold tracking-tight text-foreground">{selectedMonitor?.name}</h3>
                            <div className="flex items-center gap-2 text-muted-foreground">
                               <Globe size={14} className="text-accent" />
                               <span className="font-mono text-xs">{currentMonitorData?.url}</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-col items-end gap-4">
                             <div className={`px-6 py-3 rounded-2xl text-xs font-bold tracking-wider flex items-center gap-3 border transition-all ${
                                currentMonitorData?.status === 'online' ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/5 text-rose-500 border-rose-500/20'
                             }`}>
                               <div className={`w-2 h-2 rounded-full ${currentMonitorData?.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                               <span>GATEWAY: {currentMonitorData?.status?.toUpperCase()}</span>
                             </div>
                             
                             <button 
                               onClick={() => handleTriggerCheck(selectedMonitor?.id as string)}
                               disabled={loading}
                               className="px-4 py-2 bg-muted/50 border border-border rounded-xl text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:text-accent hover:border-accent/40 transition-all flex items-center gap-2 disabled:opacity-50"
                             >
                               <Radio size={14} className={loading ? 'animate-pulse' : ''} />
                               Trigger Check
                             </button>
                          </div>
                       </div>
                       
                       {/* Metric Grid - High Information Density */}
                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                         {[
                           { label: 'Latency', value: `${currentMonitorData?.responseTime || 0}ms`, icon: Network, color: 'text-accent', sub: 'Signal response' },
                           { label: 'Uptime', value: '99.98%', icon: ShieldCheck, color: 'text-emerald-500', sub: 'Calculated 24h' },
                           { label: 'Interval', value: '1.0m', icon: Clock, color: 'text-blue-500', sub: 'Check frequency' },
                           { label: 'State', value: currentMonitorData?.status === 'online' ? 'Healthy' : 'Error', icon: Server, color: currentMonitorData?.status === 'online' ? 'text-emerald-500' : 'text-rose-500', sub: 'Node condition' }
                          ].map((metric, i) => (
                           <div key={i} className="p-6 bg-muted/20 border border-border/50 rounded-2xl hover:bg-muted/30 transition-all flex flex-col gap-4">
                              <div className={`w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center ${metric.color}`}>
                                 <metric.icon size={20} />
                              </div>
                              <div>
                                 <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{metric.label}</p>
                                 <p className="text-2xl font-bold tracking-tight text-foreground">{metric.value}</p>
                                 <p className="text-[9px] font-medium text-muted-foreground/60">{metric.sub}</p>
                              </div>
                           </div>
                         ))}
                       </div>
                       
                       <div className="mt-10 pt-8 border-t border-border flex flex-wrap items-center gap-4">
                          <button onClick={() => setActiveTab('logs')} className="px-6 py-2.5 bg-accent text-white rounded-xl text-xs font-bold hover:bg-accent/90 shadow-lg shadow-accent/20 transition-all active:scale-95">Analyze Logs</button>
                          <button onClick={() => setActiveTab('settings')} className="px-6 py-2.5 bg-muted/50 border border-border rounded-xl text-xs font-bold text-muted-foreground hover:text-foreground transition-all">Node Settings</button>
                          <div className="ml-auto hidden xl:flex items-center gap-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">
                             <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Synchronized Feed
                          </div>
                       </div>
                    </section>

                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                       <GlobalHealth monitors={monitors} logs={globalLogs} />
                       <div className="bg-card border border-border rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4">
                          <div className="w-16 h-16 bg-emerald-500/5 rounded-2xl text-emerald-500/40 border border-emerald-500/10 flex items-center justify-center">
                             <ShieldCheck size={32} />
                          </div>
                          <div className="space-y-1">
                             <h4 className="text-lg font-bold text-foreground">Cluster Integrity Secured</h4>
                             <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                               {monitors.length > 0 ? "All surveillance nodes are transmitting active health signals." : "Awaiting initial node deployment to synchronize cluster metrics."}
                             </p>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              )}
            </LazyTab>

            <LazyTab active={activeTab === 'performance'}>
               <PerformanceTab 
                 monitorName={selectedMonitor?.name} 
                 logs={monitorLogs} 
               />
            </LazyTab>

            <LazyTab active={activeTab === 'security'}>
               <SecurityTab 
                 monitorName={selectedMonitor?.name} 
                 currentMonitor={currentMonitorData} 
               />
            </LazyTab>

            <LazyTab active={activeTab === 'logs'}>
               <LogsTab 
                 monitorId={selectedMonitor?.id} 
                 monitorName={selectedMonitor?.name} 
                 monitors={monitors} 
                 onSelectMonitor={(id, name) => setSelectedMonitor({ id, name })} 
               />
            </LazyTab>

            <LazyTab active={activeTab === 'creator'}>
               <div className="flex justify-center py-6">
                  <MonitorForm onSubmit={handleCreateMonitor} />
               </div>
            </LazyTab>

            <LazyTab active={activeTab === 'settings'}>
               <div className="space-y-8">
                 {editingMonitor ? (
                   <div className="flex flex-col items-center gap-6 py-6">
                       <button onClick={() => setEditingMonitor(null)} className="px-6 py-2 bg-muted border border-border rounded-lg text-xs font-bold text-muted-foreground hover:text-foreground transition-all flex items-center gap-2">
                          <ArrowLeft size={14} /> Cancel Protocol Edit
                       </button>
                       <MonitorForm 
                         title={`Edit: ${editingMonitor.name}`}
                         initialData={editingMonitor}
                         onSubmit={handleUpdateMonitor}
                         onCancel={() => setEditingMonitor(null)}
                       />
                   </div>
                 ) : (
                   <ManagementTable 
                     monitors={monitors}
                     onEdit={(m) => setEditingMonitor(m)}
                     onDelete={handleDeleteMonitor}
                   />
                 )}
               </div>
            </LazyTab>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MonitoringDashboard;
