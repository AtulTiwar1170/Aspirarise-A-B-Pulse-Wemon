import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Info, Zap, Activity } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { DataService } from '../services/dataService';

const AIInsights: React.FC = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{ suggestions: any[], message?: string } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchAI = async () => {
      try {
        setLoading(true);
        const res = await DataService.suggestVariants('global', controller.signal);
        setData(res.data);
      } catch (err) {
        console.error('AI load failed:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAI();
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div className="p-20 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent animate-pulse">
           <Zap size={24} />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/40">Synchronizing Neural Engine...</p>
      </div>
    );
  }

  if (data?.message) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center bg-muted/5 border-2 border-dashed border-border rounded-3xl p-12 text-center group transition-all hover:bg-muted/10">
        <div className="w-16 h-16 bg-accent/10 border border-accent/20 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-all shadow-lg">
          <Sparkles size={32} />
        </div>
        <h2 className="text-xl font-bold tracking-tight mb-2">Intelligence Node Inactive</h2>
        <p className="text-[11px] font-medium text-muted-foreground/60 max-w-sm mb-8 uppercase tracking-widest leading-relaxed">The experimental analysis engine requires active API protocol configuration to initiate session scanning.</p>
        <button 
          onClick={() => navigate(`/${userId}/Settings`)}
          className="px-10 py-3 bg-foreground text-background rounded-xl text-[10px] font-bold uppercase tracking-widest hover:opacity-90 shadow-xl shadow-foreground/10 transition-all"
        >
          Initialize AI Gateway
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="bg-card border border-border rounded-2xl p-8 flex items-start gap-6 relative overflow-hidden group hover:border-accent/10 transition-all shadow-sm">
        <div className="p-4 bg-accent/10 border border-accent/20 rounded-2xl text-accent relative z-10 shadow-sm">
          <Sparkles size={24} />
        </div>
        <div className="relative z-10">
          <h3 className="text-lg font-bold tracking-tight">Optimization Trajectory Pipeline</h3>
          <p className="text-[11px] font-medium text-muted-foreground/50 max-w-2xl mt-1 uppercase tracking-widest leading-relaxed">
            Neural analysis of 45,000+ sessions. Generating tactical insights for experimental funnel refinement.
          </p>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-all" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(data?.suggestions || []).map((s: any, i: number) => (
          <div key={i} className="p-6 bg-card border border-border rounded-2xl flex flex-col group hover:border-accent/20 transition-all shadow-sm">
            <div className="flex items-center justify-between mb-4 border-b border-border pb-4">
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center">
                    <Activity size={16} />
                 </div>
                 <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">Variation Node</span>
              </div>
              <Sparkles size={14} className="text-accent/40 group-hover:text-accent transition-colors" />
            </div>
            <h4 className="text-base font-bold tracking-tight mb-2 group-hover:text-accent transition-colors">{s.name}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed font-medium mb-6 flex-1">{s.reason}</p>
            <div className="pt-4 flex items-center justify-between border-t border-border mt-auto">
              <span className="text-[9px] font-bold text-muted-foreground/30 uppercase tracking-widest flex items-center gap-2">
                <Info size={12} /> AI Strategy
              </span>
              <button className="flex items-center gap-1.5 text-[10px] font-bold text-accent uppercase tracking-widest hover:translate-x-1 transition-all">
                Audit Variant <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}

        {!loading && (data?.suggestions || []).length === 0 && !data?.message && (
          <div className="col-span-full py-24 text-center border-2 border-dashed border-border rounded-3xl group transition-all hover:bg-muted/5">
            <div className="w-12 h-12 bg-muted/20 border border-border rounded-2xl mx-auto flex items-center justify-center text-muted-foreground/30 mb-4 group-hover:text-accent group-hover:border-accent/20 transition-all">
               <Zap size={24} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/40">No experimental telemetry nodes detected for analysis</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIInsights;
