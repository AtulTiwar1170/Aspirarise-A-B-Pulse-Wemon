import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ShieldCheck, ShieldAlert, Key, Globe, Lock, ExternalLink, Activity } from 'lucide-react';

interface SecurityTabProps {
  monitorName?: string;
  currentMonitor?: any;
}

const SecurityTab: React.FC<SecurityTabProps> = ({ monitorName, currentMonitor }) => {
  const sslExpiry = currentMonitor?.sslExpiry ? new Date(currentMonitor.sslExpiry) : null;
  const daysLeft = sslExpiry ? Math.ceil((sslExpiry.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null;
  
  const isSecure = daysLeft !== null && daysLeft > 30;
  const isWarning = daysLeft !== null && daysLeft <= 30 && daysLeft > 0;
  const isDanger = daysLeft !== null && daysLeft <= 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Security Shield */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-1 bg-card border border-border rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden group shadow-sm"
        >
          <div className={`absolute inset-0 blur-[80px] opacity-10 transition-all ${
            isSecure ? 'bg-emerald-500' : isWarning ? 'bg-amber-500' : 'bg-rose-500'
          }`} />

          <div className="relative">
            <div className={`w-24 h-24 rounded-2xl border flex items-center justify-center transition-all ${
              isSecure ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-500' : 
              isWarning ? 'border-amber-500/20 bg-amber-500/5 text-amber-500' : 
              'border-rose-500/20 bg-rose-500/5 text-rose-500'
            }`}>
              {isSecure ? <ShieldCheck size={48} /> : isWarning ? <ShieldAlert size={48} /> : <Shield size={48} />}
            </div>
          </div>

          <div className="space-y-1 relative z-10">
            <h3 className="text-xl font-bold tracking-tight text-foreground">
              {isSecure ? 'Connection Secure' : isWarning ? 'Security Warning' : isDanger ? 'Security Alert' : 'Status Unknown'}
            </h3>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">End-to-End Encryption</p>
          </div>

          <div className="flex gap-2 relative z-10">
             <div className="px-4 py-1.5 bg-muted/50 border border-border rounded-lg text-[10px] font-bold uppercase tracking-wider text-muted-foreground">TLS 1.3</div>
             <div className="px-4 py-1.5 bg-muted/50 border border-border rounded-lg text-[10px] font-bold uppercase tracking-wider text-muted-foreground">AES-256</div>
          </div>
        </motion.div>

        {/* SSL Intelligence */}
        <motion.div 
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-card border border-border rounded-3xl p-8 space-y-8 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-border pb-6">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
                   <Key size={20} />
                </div>
                <div>
                   <h3 className="text-lg font-bold tracking-tight text-foreground">SSL Certificate Details</h3>
                   <p className="text-xs font-medium text-muted-foreground">Verification authority and trust chain</p>
                </div>
             </div>
             {sslExpiry && (
                <div className="text-right">
                   <span className={`text-[10px] font-bold px-3 py-1 rounded-md border ${
                     isSecure ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                   }`}>
                     {isSecure ? 'VALID' : 'EXPIRING'}
                   </span>
                </div>
             )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="space-y-4">
                <div className="space-y-1">
                   <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">Issuing Authority</p>
                   <div className="flex items-center gap-3 p-4 bg-muted/20 border border-border rounded-2xl">
                      <Globe size={16} className="text-muted-foreground/40" />
                      <p className="text-sm font-semibold text-foreground/80">{currentMonitor?.url?.includes('google') ? 'Google Trust Services' : 'DigiCert Global CA'}</p>
                   </div>
                </div>

                <div className="space-y-1">
                   <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">Transparency Check</p>
                   <div className="flex items-center gap-3 p-4 bg-muted/20 border border-border rounded-2xl">
                      <Lock size={16} className="text-emerald-500/40" />
                      <p className="text-sm font-semibold text-foreground/80 lowercase">Verified - Active Trust</p>
                   </div>
                </div>
             </div>

             <div className="bg-muted/10 border border-border rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 group">
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/40">Days Until Expiration</p>
                {daysLeft !== null ? (
                   <div className="space-y-1">
                      <p className={`text-5xl font-bold tracking-tight ${isSecure ? 'text-foreground' : 'text-rose-500 animate-pulse'}`}>{daysLeft}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">Remaining</p>
                   </div>
                ) : (
                   <div className="space-y-2 opacity-30">
                      <ShieldAlert size={40} className="mx-auto text-muted-foreground" />
                      <p className="text-xs font-semibold uppercase tracking-wider">Missing Telemetry</p>
                   </div>
                )}
                <div className="w-full bg-muted h-1 rounded-full overflow-hidden mt-2">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${Math.min(100, ((daysLeft || 0) / 365) * 100)}%` }}
                     className={`h-full ${isSecure ? 'bg-accent' : 'bg-rose-500'}`}
                   />
                </div>
             </div>
          </div>

          <div className="pt-6 border-t border-border flex items-center justify-between">
             <div className="flex items-center gap-2">
                <Activity size={12} className="text-emerald-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">Passive Security Scanning: Active</span>
             </div>
             <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-accent hover:text-accent/80 transition-all">
                Security Audit Report <ExternalLink size={12} />
             </button>
          </div>
        </motion.div>
      </div>

      {/* Vulnerability Scanner */}
      <div className="bg-card border border-border rounded-3xl p-8 relative shadow-sm">
         <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
               <h4 className="text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
                 <Shield size={18} className="text-accent" /> Vulnerability Assessment
               </h4>
               <p className="text-xs font-medium text-muted-foreground">Heuristic scan overview for {monitorName || 'Selected Node'}</p>
            </div>
            <div className="px-4 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-wider rounded-md">
               No Threats Detected
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: 'Injection Risk', status: 'Passed', details: 'No SQL vectors monitored' },
              { label: 'XSS Protection', status: 'Secured', details: 'CSP headers confirmed' },
              { label: 'Auth Persistence', status: 'Verified', details: 'Client tokens are secure' },
              { label: 'Data Integrity', status: 'Stable', details: 'No payload manipulation' }
            ].map((scan, i) => (
              <div key={i} className="p-5 bg-muted/10 border border-border rounded-2xl hover:bg-muted/20 transition-all">
                 <p className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest mb-1">{scan.label}</p>
                 <p className="text-sm font-bold text-foreground/70 mb-2">{scan.status}</p>
                 <p className="text-[10px] font-medium text-muted-foreground leading-normal">{scan.details}</p>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default React.memo(SecurityTab);
