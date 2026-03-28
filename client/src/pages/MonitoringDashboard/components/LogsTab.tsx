import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ListFilter, Clock, AlertCircle, RefreshCcw, Database } from 'lucide-react';
import { DataService } from '../../../services/dataService';

interface LogsTabProps {
  monitorId?: string;
  monitorName?: string;
  onSelectMonitor?: (id: string, name: string) => void;
  monitors?: any[];
}

const LogsTab: React.FC<LogsTabProps> = ({ monitorId, monitorName, onSelectMonitor, monitors = [] }) => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLogs = async () => {
    if (!monitorId) return;
    try {
      setLoading(true);
      setError(null);
      const { data } = await DataService.getMonitorLogs(monitorId);
      setLogs(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [monitorId]);

  return (
    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm h-full flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-border pb-6">
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
            <Database className="text-accent" size={18} /> Signal History
          </h2>
          <p className="text-xs font-medium text-muted-foreground">
            {monitorId ? `Auditing protocol logs for ${monitorName}` : "Select a node to view historical telemetry"}
          </p>
        </div>

        {monitors.length > 1 && (
          <div className="flex items-center gap-3">
            <select
              value={monitorId || ''}
              onChange={(e) => {
                const monitor = monitors.find(m => m._id === e.target.value);
                if (monitor && onSelectMonitor) onSelectMonitor(monitor._id, monitor.name);
              }}
              className="bg-muted/50 border border-border rounded-lg px-3 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-accent transition-all"
            >
              <option value="">Select node...</option>
              {monitors.map(m => (
                <option key={m._id} value={m._id}>{m.name}</option>
              ))}
            </select>
            <button
              onClick={fetchLogs}
              disabled={!monitorId || loading}
              className="p-2 bg-accent/10 text-accent rounded-lg hover:bg-accent hover:text-white transition-all disabled:opacity-50"
            >
              <RefreshCcw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto pr-2 space-y-2.5 custom-scrollbar">
        {!monitorId ? (
          <div className="flex flex-col items-center justify-center h-64 border border-dashed border-border rounded-2xl bg-muted/5">
            <ListFilter size={48} className="mb-4 text-muted-foreground/20" />
            <p className="text-sm font-medium text-muted-foreground/60">No monitoring node selected</p>
          </div>
        ) : loading ? (
          [1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-16 bg-muted/20 animate-pulse rounded-xl" />
          ))
        ) : error ? (
          <div className="text-center py-12 bg-rose-500/5 rounded-2xl border border-rose-500/20">
            <AlertCircle size={24} className="mx-auto text-rose-500 mb-2 opacity-50" />
            <p className="text-xs font-bold text-rose-500 uppercase tracking-widest">{error}</p>
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-12 bg-muted/5 rounded-2xl border border-dashed border-border">
            <p className="text-xs text-muted-foreground font-medium italic">No signal packets recorded yet</p>
          </div>
        ) : (
          logs.map((log, i) => (
            <motion.div
              key={log._id || i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="px-5 py-3.5 bg-muted/10 border border-transparent hover:border-border/50 rounded-xl flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`w-1.5 h-1.5 rounded-full ${log.status === 'online' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                <div>
                  <span className="text-sm font-semibold text-foreground/80">{log.message}</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Clock size={10} className="text-muted-foreground/40" />
                    <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-tight">{new Date(log.timestamp).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${log.status === 'online' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {log.responseTime ? `${log.responseTime}ms` : 'FAIL'}
                </p>
                <p className="text-[9px] font-bold text-muted-foreground/30 uppercase tracking-wider">Latency</p>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default React.memo(LogsTab);
