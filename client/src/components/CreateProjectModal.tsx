import React, { useState } from 'react';
import { X, Globe, Zap, Loader2 } from 'lucide-react';
import { DataService } from '../services/dataService';
import { useToast } from '../context/ToastContext';

interface Props {
  onClose: () => void;
  onSuccess: () => void;
  isMandatory?: boolean;
}

const CreateProjectModal: React.FC<Props> = ({ onClose, onSuccess, isMandatory = false }) => {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await DataService.createProject({ name, websiteUrl: url });
      showToast('Site launched successfully', 'success');
      window.dispatchEvent(new Event('projectsUpdated'));
      onSuccess();
    } catch (error: any) {
      console.error('Failed to create project:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-background/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 transition-all"
      onClick={isMandatory ? undefined : onClose}
    >
      <div 
        className="w-full max-w-md bg-card border border-border rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 border-b border-border flex justify-between items-center bg-muted/30">
          <div>
            <h2 className="text-2xl font-bold italic tracking-tight uppercase">
              {isMandatory ? 'Initialize Site' : 'Add New Site'}
            </h2>
            <p className="text-xs text-muted-foreground uppercase font-black tracking-widest mt-1">
              {isMandatory ? 'Setup Required' : 'Satellite Deployment'}
            </p>
          </div>
          {!isMandatory && (
            <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
              <X size={20} />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Zap size={14} className="text-accent" /> Site Name
            </label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Marketing Store"
              className="w-full bg-muted/50 border border-border rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-4 focus:ring-accent/20 transition-all font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Globe size={14} className="text-primary" /> Website URL
            </label>
            <input
              required
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://mysite.com"
              className="w-full bg-muted/50 border border-border rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all font-medium"
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-accent text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-[0_10px_30px_-5px_rgba(245,158,11,0.4)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Launch Site'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;
