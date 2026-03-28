import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Edit2, Trash2, Globe, Clock, ShieldCheck, Database } from 'lucide-react';

interface ManagementTableProps {
  monitors: any[];
  onEdit: (monitor: any) => void;
  onDelete: (id: string, name: string) => void;
}

const ManagementTable: React.FC<ManagementTableProps> = ({ monitors, onEdit, onDelete }) => {
  return (
    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm relative overflow-hidden transition-all">
      <div className="flex items-center justify-between mb-8 border-b border-border pb-6">
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight flex items-center gap-2 text-foreground">
            <Settings className="text-accent" size={18} /> Node Operations
          </h2>
          <p className="text-xs font-medium text-muted-foreground">Manage and configure monitoring extraction points</p>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className="pb-4 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60 pl-4">Node Name</th>
              <th className="pb-4 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60">Endpoint URL</th>
              <th className="pb-4 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60">Security</th>
              <th className="pb-4 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60 text-right pr-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {monitors.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-24 text-center">
                   <Database size={40} className="mx-auto text-muted-foreground/10 mb-4" />
                   <p className="text-sm font-medium text-muted-foreground/40 italic">No nodes detected in the cluster</p>
                </td>
              </tr>
            ) : (
              monitors.map((site, i) => (
                <motion.tr
                  key={site._id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="group hover:bg-muted/10 transition-all"
                >
                  <td className="py-6 pl-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-muted/50 border border-border flex items-center justify-center text-muted-foreground/60 group-hover:text-accent transition-all">
                        <Globe size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-foreground/80 group-hover:text-foreground transition-colors">{site.name}</p>
                        <div className="flex items-center gap-2 text-[10px] text-muted-foreground/60 font-medium uppercase tracking-tight mt-0.5">
                           <Clock size={10} /> {new Date(site.lastCheck).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-6">
                    <p className="text-xs font-mono font-medium text-muted-foreground group-hover:text-foreground/60 transition-colors truncate max-w-[200px]">{site.url}</p>
                  </td>
                  <td className="py-6">
                    <div className="flex items-center gap-2">
                       <ShieldCheck size={14} className="text-emerald-500/60" />
                       <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground/40">Active TLS</span>
                    </div>
                  </td>
                  <td className="py-6 pr-4">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                      <button 
                        onClick={() => onEdit(site)}
                        className="w-10 h-10 flex items-center justify-center bg-muted border border-border hover:bg-accent hover:text-white rounded-xl transition-all"
                        title="Edit Node"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                         onClick={() => onDelete(site._id, site.name)}
                        className="w-10 h-10 flex items-center justify-center bg-muted border border-border hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                        title="Delete Node"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManagementTable;
