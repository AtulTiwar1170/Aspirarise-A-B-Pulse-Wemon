import React, { useState, useEffect } from 'react';
import { Search, Plus, Play, Pause, Trash2, X, Flag, Zap, Target, Sparkles, Code, Eye, RefreshCw, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CreateFlagForm from '../components/CreateFlagForm';
import { DataService } from '../services/dataService';
import Tooltip from '../components/Tooltip';
import { useToast } from '../context/ToastContext';
import { useProject } from '../context/ProjectContext';

const Flags: React.FC = () => {
  const { activeProjectId } = useProject();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'active' | 'archived'>('active');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [flags, setFlags] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFlag, setSelectedFlag] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchFlags = async (signal?: AbortSignal) => {
    if (!activeProjectId) return;
    try {
      setLoading(true);
      const { data } = await DataService.getFlags(activeProjectId, signal);
      setFlags(data || []);
    } catch (error: any) {
      if (error.name === 'CanceledError' || error.name === 'AbortError') return;
      console.error('Failed to fetch flags:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchFlags(controller.signal);
    return () => controller.abort();
  }, [activeProjectId]);

  const handleToggleFlag = async (id: string) => {
    try {
      setFlags(prev => prev.map(f => (f._id === id || f.id === id) ? { ...f, status: f.status === 'active' ? 'paused' : 'active' } : f));
      await DataService.toggleFlag(id);
    } catch (error) {
      console.error('Failed to toggle flag:', error);
      fetchFlags();
    }
  };

  const handleDeleteFlag = async (id: string, name: string) => {
    if (!window.confirm(`Are you absolutely sure you want to delete the flag "${name}"? This action cannot be undone.`)) return;
    try {
      await DataService.deleteFlag(id);
      setFlags(prev => prev.filter(f => (f._id !== id && f.id !== id)));
      if (selectedFlag?._id === id || selectedFlag?.id === id) setSelectedFlag(null);
    } catch (error) {
      console.error('Failed to delete flag:', error);
    }
  };

  const filteredFlags = flags.filter(f => 
    (f.name.toLowerCase().includes(searchQuery.toLowerCase()) || f.key.toLowerCase().includes(searchQuery.toLowerCase())) &&
    (activeTab === 'active' ? f.status !== 'archived' : f.status === 'archived')
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20 p-4 lg:p-0">
      {/* 1. Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-accent/10 border border-accent/20 text-accent px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest">
              Control Hub
            </span>
            <div className="flex items-center gap-1.5 ml-2">
               <div className="w-1.5 h-1.5 bg-accent/40 rounded-full animate-pulse" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Variables Management</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Feature <span className="text-accent underline decoration-2 underline-offset-8">Flags</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
           <button 
             onClick={() => fetchFlags()}
             className="p-2.5 bg-muted/50 border border-border hover:border-accent/30 rounded-xl transition-all"
           >
             <RefreshCw size={18} className={`${loading ? 'animate-spin' : ''} text-muted-foreground`} />
           </button>
           <button 
             onClick={() => setIsFormOpen(true)}
             className="bg-accent text-white px-8 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent/90 shadow-lg shadow-accent/20 flex items-center gap-2 group transition-all"
           >
             Initialize Flag <Plus size={16} className="group-hover:rotate-90 transition-transform duration-300" />
           </button>
        </div>
      </motion.div>

      {/* 2. Search & Tabs */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-card border border-border p-4 rounded-3xl shadow-sm">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/40" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search experiments or keys..."
            className="w-full bg-muted/30 border border-border rounded-xl pl-12 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/10 focus:bg-muted/50 transition-all text-foreground"
          />
        </div>
        <div className="flex p-1 bg-muted/30 rounded-xl border border-border">
          {(['active', 'archived'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeTab === tab ? 'bg-card text-accent shadow-sm border border-border/50' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {isFormOpen && (
        <CreateFlagForm 
          onClose={() => {
            setIsFormOpen(false);
            setSelectedFlag(null);
          }} 
          initialData={selectedFlag} 
        />
      )}

      {/* 3. Flags Grid/List */}
      <div className="space-y-3">
        {loading ? (
          <div className="grid grid-cols-1 gap-3">
            {[1,2,3].map(i => <div key={i} className="h-24 bg-card animate-pulse rounded-2xl border border-border" />)}
          </div>
        ) : filteredFlags.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center bg-muted/5 border-2 border-dashed border-border rounded-[2.5rem] text-center space-y-4">
             <div className="w-14 h-14 rounded-2xl bg-muted/30 flex items-center justify-center text-muted-foreground/20">
                <Flag size={28} />
             </div>
             <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60">No active signals</p>
                <p className="text-[10px] font-medium text-muted-foreground/40 mt-1">Awaiting experimental configuration</p>
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            <AnimatePresence mode="popLayout">
              {filteredFlags.map((flag, i) => (
                <motion.div 
                  key={flag._id || flag.id}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-card border border-border p-5 rounded-2xl hover:border-accent/20 transition-all group flex items-center justify-between relative overflow-hidden shadow-sm"
                >
                  <div className="flex items-center gap-5 relative z-10">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all ${
                      flag.status === 'active' 
                        ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500/20' 
                        : 'border-border bg-muted/30 text-muted-foreground'
                    }`}>
                      {flag.status === 'active' ? <Zap size={20} /> : <Pause size={20} />}
                    </div>
                    <div>
                       <div className="flex items-center gap-3">
                          <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">{flag.name}</h3>
                          <span className="text-[9px] font-bold uppercase px-2 py-0.5 bg-muted border border-border rounded text-muted-foreground tracking-widest">{flag.key}</span>
                       </div>
                       <div className="flex items-center gap-4 mt-1">
                          <div className="flex items-center gap-1.5 text-muted-foreground/60">
                             <Users size={12} />
                             <span className="text-[10px] font-bold uppercase tracking-tighter">{flag.rollout || '0%'} Coverage</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-muted-foreground/60">
                             <Target size={12} />
                             <span className="text-[10px] font-bold uppercase tracking-tighter">{flag.variants?.length || 0} Variants</span>
                          </div>
                       </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all relative z-10">
                    <Tooltip text={flag.status === 'active' ? 'Disable Signal' : 'Enable Signal'} position="top">
                      <button 
                         onClick={() => handleToggleFlag(flag._id || flag.id)}
                         className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all border ${
                           flag.status === 'active' 
                             ? 'bg-amber-500/10 border-amber-500/20 text-amber-500 hover:bg-amber-500 hover:text-white' 
                             : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 hover:bg-emerald-500 hover:text-white'
                         }`}
                      >
                         {flag.status === 'active' ? <Pause size={16} /> : <Play size={16} />}
                      </button>
                    </Tooltip>
                    
                    <button 
                       onClick={() => setSelectedFlag(flag)}
                       className="w-10 h-10 flex items-center justify-center bg-muted/50 border border-border hover:bg-card text-foreground rounded-xl transition-all"
                    >
                       <Eye size={16} />
                    </button>

                    <button 
                       onClick={() => handleDeleteFlag(flag._id || flag.id, flag.name)}
                       className="w-10 h-10 flex items-center justify-center bg-rose-500/10 border border-rose-500/20 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                    >
                       <Trash2 size={16} />
                    </button>
                  </div>
                  
                  {/* Progress Indicator */}
                  <div 
                    className={`absolute bottom-0 left-0 h-0.5 transition-all duration-1000 ${flag.status === 'active' ? 'bg-accent/40' : 'bg-muted'}`}
                    style={{ width: flag.rollout || '0%' }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* 4. Insight Panel */}
      <AnimatePresence>
        {selectedFlag && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex justify-end"
          >
            <div className="absolute inset-0 bg-background/40 backdrop-blur-sm" onClick={() => setSelectedFlag(null)} />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-card border-l border-border h-full shadow-2xl p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-10 pb-6 border-b border-border">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight">{selectedFlag.name}</h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/50">Pulse Analytics</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedFlag(null)}
                  className="w-10 h-10 hover:bg-muted border border-transparent hover:border-border rounded-xl flex items-center justify-center transition-all text-muted-foreground hover:text-foreground"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <div className="p-6 bg-muted/30 border border-border rounded-2xl relative overflow-hidden group">
                  <div className="absolute top-2 right-2 opacity-5">
                    <Code size={40} />
                  </div>
                  <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/60 block mb-4">Implementation Protocol</label>
                  <div className="font-mono text-[11px] space-y-2 leading-relaxed bg-black/5 dark:bg-black/20 p-4 rounded-xl border border-border/50">
                    <p className="text-accent"><span className="opacity-40 text-foreground">const</span> {'{'} enabled {'}'} = useFlag('<span className="text-foreground">{selectedFlag.key}</span>');</p>
                    <p><span className="text-accent">if</span> (enabled) {'{'}</p>
                    <p className="pl-4 text-emerald-500 opacity-60 font-medium">// Target identified</p>
                    <p>{'}'}</p>
                  </div>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(`const { enabled } = useFlag('${selectedFlag.key}');`);
                      showToast('Protocol copied', 'info');
                    }}
                    className="mt-4 w-full py-2.5 bg-accent text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent/90 transition-all shadow-md"
                  >
                    Copy Signal Key
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="p-5 bg-muted/20 border border-border rounded-2xl">
                      <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40 mb-1">Node Status</p>
                      <p className="text-sm font-bold capitalize text-foreground">{selectedFlag.status}</p>
                   </div>
                   <div className="p-5 bg-muted/20 border border-border rounded-2xl">
                      <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40 mb-1">Coverage</p>
                      <p className="text-sm font-bold text-foreground">{selectedFlag.rollout || '0%'}</p>
                   </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Target size={14} className="text-accent" />
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-foreground">Experimentation Matrix</h4>
                  </div>
                  <div className="space-y-2">
                    {(selectedFlag.variants || ['Control', 'Variant A']).map((v: any, i: number) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-muted/10 border border-border rounded-xl group/variant">
                        <span className="text-xs font-bold text-foreground/70 group-hover/variant:text-foreground transition-colors">{typeof v === 'string' ? v : v.name}</span>
                        <span className="text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest">{100 / (selectedFlag.variants?.length || 2)}% Weighted</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-border mt-auto">
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="w-full bg-muted border border-border text-foreground hover:bg-accent hover:text-white hover:border-accent/20 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all shadow-sm"
                >
                  Configure Variations
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Flags;
