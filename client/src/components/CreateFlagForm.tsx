import React, { useState } from 'react';
import { X, Plus, Info, Trash2, Sparkles, Target } from 'lucide-react';
import { DataService } from '../services/dataService';
import { useToast } from '../context/ToastContext';

interface CreateFlagFormProps {
  onClose: () => void;
  initialData?: any;
}

const CreateFlagForm: React.FC<CreateFlagFormProps> = ({ onClose, initialData }) => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    key: initialData?.key || '',
    description: initialData?.description || '',
    type: initialData?.type || 'boolean'
  });
  
  const [variants, setVariants] = useState(
    initialData?.variants?.length > 0 
      ? initialData.variants.map((v: any) => ({ ...v })) 
      : [
          { name: 'Control', value: 'v1', rollout: 50 },
          { name: 'Test Variant', value: 'v2', rollout: 50 }
        ]
  );

  const addVariant = () => {
    setVariants([...variants, { name: `Variant ${variants.length + 1}`, value: `v${variants.length + 1}`, rollout: 0 }]);
  };

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_: any, i: number) => i !== index));
  };

  const handleUpdateVariant = (index: number, field: string, value: any) => {
    const updated = [...variants];
    updated[index] = { ...updated[index], [field]: value };
    setVariants(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.key) {
      showToast('Validation Failed: Name/Key required', 'warning');
      return;
    }
    
    setLoading(true);
    try {
      const projectId = localStorage.getItem('activeProjectId');
      const payload = {
        ...formData,
        projectId,
        variants: variants.map((v: any) => ({ name: v.name, value: v.value, rollout: v.rollout }))
      };

      if (initialData?._id || initialData?.id) {
        await DataService.updateFlag(initialData._id || initialData.id, payload);
        showToast('Configuration Updated', 'success');
      } else {
        await DataService.createFlag(payload);
        showToast('Node Deployed', 'success');
      }
      
      onClose();
      window.location.reload();
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-card border border-border shadow-2xl rounded-3xl flex flex-col max-h-[90vh] overflow-hidden transition-all">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <Target size={18} />
             </div>
             <div>
                <h2 className="text-lg font-bold tracking-tight">{initialData ? 'Configure Signal' : 'Initialize Feature Node'}</h2>
                <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40">Experimental Core Configuration</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-muted border border-transparent hover:border-border rounded-xl transition-all text-muted-foreground">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col h-full overflow-hidden">
          <div className="p-8 overflow-y-auto space-y-8 flex-1 custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 ml-1">Flag Identity Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Optimized Checkout Flow" 
                  className="w-full bg-muted/20 border border-border rounded-xl px-5 py-3 text-sm font-bold focus:outline-none focus:border-accent focus:bg-muted/40 transition-all" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 ml-1">Unique Signal Key</label>
                <input 
                  type="text" 
                  value={formData.key}
                  onChange={e => setFormData({ ...formData, key: e.target.value })}
                  placeholder="FL_SECURE_PAYMENT" 
                  className="w-full bg-muted/20 border border-border rounded-xl px-5 py-3 text-sm font-mono font-bold text-accent focus:outline-none focus:border-accent focus:bg-muted/40 transition-all" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 ml-1">Operational Description</label>
              <textarea 
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Briefly define the scope of this experimental node..." 
                className="w-full bg-muted/20 border border-border rounded-xl px-5 py-3 text-sm font-bold h-24 focus:outline-none focus:border-accent focus:bg-muted/40 transition-all resize-none"
              ></textarea>
            </div>

            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                   <Sparkles size={14} className="text-accent" />
                   <label className="text-[10px] font-bold uppercase tracking-widest text-foreground">Variation Matrix</label>
                </div>
                <button 
                  type="button"
                  onClick={addVariant}
                  className="text-[10px] font-bold uppercase tracking-widest text-accent hover:opacity-80 transition-opacity flex items-center gap-1.5"
                >
                  <Plus size={14} /> Add Variation
                </button>
              </div>
              
              <div className="space-y-3">
                {variants.map((v: any, index: number) => (
                  <div key={index} className="flex flex-col p-5 bg-muted/10 border border-border rounded-2xl group transition-all hover:border-accent/10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3 flex-1">
                        <input 
                          type="text" 
                          value={v.name} 
                          onChange={(e) => handleUpdateVariant(index, 'name', e.target.value)} 
                          placeholder="Variant Name"
                          className="bg-transparent border-none p-0 text-sm font-bold focus:ring-0 text-foreground w-full" 
                        />
                      </div>
                      <div className="flex items-center gap-3">
                         <input 
                            type="text" 
                            value={v.value} 
                            onChange={(e) => handleUpdateVariant(index, 'value', e.target.value)} 
                            className="w-24 bg-muted/40 border border-border rounded-lg px-3 py-1 text-[10px] font-mono font-bold text-accent" 
                          />
                          {variants.length > 1 && (
                            <button type="button" onClick={() => removeVariant(index)} className="p-1.5 text-muted-foreground/30 hover:text-rose-500 transition-colors">
                              <Trash2 size={14} />
                            </button>
                          )}
                      </div>
                    </div>
                    <div className="flex items-center gap-5">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden relative">
                         <div 
                           className="absolute inset-y-0 left-0 bg-accent transition-all duration-500"
                           style={{ width: `${v.rollout}%` }}
                         />
                         <input 
                            type="range" 
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                            value={v.rollout} 
                            onChange={(e) => handleUpdateVariant(index, 'rollout', parseInt(e.target.value))} 
                          />
                      </div>
                      <span className="text-[10px] font-bold font-mono text-muted-foreground w-8 text-right">{v.rollout}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 bg-accent/5 border border-accent/10 rounded-2xl flex gap-4 items-start">
              <Info className="text-accent shrink-0 mt-0.5" size={18} />
              <p className="text-[10px] font-bold text-muted-foreground/60 leading-relaxed uppercase tracking-widest">
                Protocol: Traffic is distributed according to cumulative rollout weights. Ensure total sum equals 100% for full deployment.
              </p>
            </div>
          </div>

          <div className="p-6 border-t border-border bg-muted/5 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-8 py-2.5 border border-border rounded-xl text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
              Abort
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="px-10 py-2.5 bg-accent text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent/90 shadow-lg shadow-accent/20 disabled:opacity-50 transition-all"
            >
              {loading ? 'Processing...' : (initialData ? 'Update Node' : 'Deploy Signal')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFlagForm;
