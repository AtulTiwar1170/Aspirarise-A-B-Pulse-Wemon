import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Search, Trash2, RefreshCcw, Globe, Server, Terminal, Radio } from 'lucide-react';

interface StatusBoardProps {
  monitors: any[];
  loading: boolean;
  error?: string | null;
  onRefresh: () => void;
  onDelete: (id: string, name: string) => void;
  onViewHistory: (id: string, name: string) => void;
  onTriggerCheck?: (id: string) => void;
}

const StatusBoard: React.FC<StatusBoardProps> = ({ monitors, loading, error, onRefresh, onDelete, onViewHistory, onTriggerCheck }) => {
  const [search, setSearch] = React.useState('');

  const filteredMonitors = React.useMemo(() => {
    if (!search.trim()) return monitors;
    const term = search.toLowerCase();
    return monitors.filter(m => 
      m.name.toLowerCase().includes(term) || 
      m.url.toLowerCase().includes(term) ||
      (m._id && m._id.toLowerCase().includes(term))
    );
  }, [monitors, search]);

  return (
    <div className="bg-card border border-border/50 rounded-[2rem] p-8 shadow-sm relative overflow-hidden transition-all group/board">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-border/30 pb-8">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-3 text-foreground/80">
            <Terminal className="text-accent" size={20} /> Infrastructure Nodes
          </h2>
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30 ml-1">Real-time status of global tactical assets</p>
        </div>
        
        <div className="relative group/search">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/40 group-focus-within/search:text-accent transition-all" size={16} />
          <input 
            type="text" 
            placeholder="Filter nodes by ID or URL..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 pr-6 py-3 bg-muted/20 border border-border/50 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-accent/5 focus:bg-muted/40 transition-all w-80 text-foreground/90 placeholder:text-muted-foreground/40"
          />
        </div>
      </div>

      <div className="space-y-2 max-h-[600px] overflow-auto custom-scrollbar pr-2">
        {loading && monitors.length === 0 ? (
          <div className="space-y-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-muted/20 animate-pulse rounded-2xl border border-border" />
            ))}
          </div>
        ) : error && monitors.length === 0 ? (
          <div className="text-center py-16 bg-rose-500/5 rounded-3xl border border-dashed border-rose-500/20">
            <AlertCircle size={40} className="mx-auto text-rose-500 mb-4 opacity-40" />
            <p className="text-sm text-foreground font-semibold px-4">Connection Error: {error}</p>
            <button onClick={onRefresh} className="mt-6 px-6 py-2.5 bg-rose-500 text-white text-xs font-bold rounded-xl hover:bg-rose-600 transition-all">
              Retry Connection
            </button>
          </div>
        ) : filteredMonitors.length === 0 ? (
          <div className="text-center py-20 bg-muted/10 rounded-3xl border border-dashed border-border flex flex-col items-center">
             <Server className="text-muted-foreground/20 mb-4" size={48} />
             <p className="text-sm text-muted-foreground font-medium">No active monitoring nodes found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {filteredMonitors.map((site, i) => (
              <motion.div
                key={site._id || i}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center justify-between p-5 bg-muted/5 border border-border/30 rounded-2xl hover:bg-muted/10 hover:border-accent/10 transition-all group/row relative overflow-hidden"
              >
                <div className="flex items-center gap-6 relative z-10">
                  <div className={`w-2 h-2 rounded-full ${
                    site.status === 'online' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/20' :
                    site.status === 'offline' ? 'bg-rose-500 shadow-lg shadow-rose-500/20' :
                    'bg-amber-400'
                  } group-hover/row:scale-125 transition-transform`} />
                  
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-foreground/70 group-hover/row:text-accent transition-colors">{site.name}</h4>
                    <div className="flex items-center gap-2">
                       <Globe size={12} className="text-muted-foreground/30" />
                       <p className="text-[10px] text-muted-foreground/50 font-bold uppercase tracking-widest truncate max-w-[240px]">
                         {site.url}
                       </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-10 relative z-10">
                  <div className="hidden lg:block text-right">
                    <p className="text-[9px] font-bold text-muted-foreground/30 uppercase tracking-[0.2em] mb-1">Latency Feed</p>
                    <p className={`text-sm font-bold tabular-nums ${site.status === 'online' ? 'text-foreground/80' : 'text-muted-foreground/20'}`}>
                      {site.responseTime ? `${site.responseTime}ms` : '---'}
                    </p>
                  </div>
                  
                  <div className={`px-4 py-1.5 rounded-xl border text-[9px] font-bold uppercase tracking-widest text-center min-w-[100px] transition-all ${
                    site.status === 'online' ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-500' :
                    site.status === 'offline' ? 'bg-rose-500/5 border-rose-500/20 text-rose-500' :
                    'bg-amber-500/5 border-amber-500/20 text-amber-500'
                  }`}>
                    {site.status === 'online' ? 'Synchronized' : site.status?.toUpperCase()}
                  </div>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                    {onTriggerCheck && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onTriggerCheck(site._id);
                        }}
                        disabled={loading}
                        className="w-10 h-10 flex items-center justify-center bg-muted border border-border hover:bg-emerald-500 hover:text-white rounded-xl transition-all disabled:opacity-30"
                        title="Check Now"
                      >
                        <Radio size={16} className={loading ? 'animate-pulse' : ''} />
                      </button>
                    )}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewHistory(site._id, site.name);
                      }}
                      className="w-10 h-10 flex items-center justify-center bg-muted border border-border hover:bg-accent hover:text-white rounded-xl transition-all"
                      title="View Details"
                    >
                      <Terminal size={16} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(site._id, site.name);
                      }}
                      className="w-10 h-10 flex items-center justify-center bg-muted border border-border hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                      title="Remove Node"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 border-t border-border pt-6">
        <button 
          onClick={onRefresh}
          className="w-full py-4 bg-muted/30 border border-border rounded-2xl hover:bg-muted/50 hover:border-accent/40 text-[11px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all flex items-center justify-center gap-3"
        >
          <RefreshCcw size={16} className={loading ? 'animate-spin' : ''} /> Scan Infrastructure
        </button>
      </div>
    </div>
  );
};

export default React.memo(StatusBoard);
