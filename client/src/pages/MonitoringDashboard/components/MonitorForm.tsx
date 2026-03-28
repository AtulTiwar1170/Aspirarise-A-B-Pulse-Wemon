import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Shield, AlertCircle, Save, X, Radio, Terminal, Clock, ChevronDown, Check } from 'lucide-react';
import { WORLD_REGIONS, ALL_COUNTRIES } from '../../../constants/geoData';

interface MonitorFormProps {
  initialData?: { name: string; url: string; frequency?: number; regions?: string[]; countries?: string[]; _id?: string };
  onSubmit: (data: { name: string; url: string; frequency: number; regions: string[]; countries: string[] }) => Promise<void>;
  onCancel?: () => void;
  title?: string;
}

const MonitorForm: React.FC<MonitorFormProps> = ({ initialData, onSubmit, onCancel, title = "Deploy Monitoring Node" }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [url, setUrl] = useState(initialData?.url || '');
  const [frequency, setFrequency] = useState(initialData?.frequency || 5);
  const [selectedRegions, setSelectedRegions] = useState<string[]>(initialData?.regions || ['Global']);
  const [selectedCountries, setSelectedCountries] = useState<string[]>(initialData?.countries || ['All']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showRegionDropdown, setShowRegionDropdown] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  const toggleRegion = (region: string) => {
    setSelectedRegions(prev => {
      if (region === 'Global') return ['Global'];
      const filtered = prev.filter(r => r !== 'Global');
      if (prev.includes(region)) {
        const next = filtered.filter(r => r !== region);
        return next.length === 0 ? ['Global'] : next;
      }
      return [...filtered, region];
    });
  };

  const toggleCountry = (country: string) => {
    setSelectedCountries(prev => {
      if (country === 'All') return ['All'];
      const filtered = prev.filter(c => c !== 'All');
      if (prev.includes(country)) {
        const next = filtered.filter(c => c !== country);
        return next.length === 0 ? ['All'] : next;
      }
      return [...filtered, country];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !url) {
      setError("Identification and target URL are required");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await onSubmit({ 
        name, 
        url, 
        frequency, 
        regions: selectedRegions, 
        countries: selectedCountries 
      });
      if (!initialData) {
        setName('');
        setUrl('');
        setFrequency(5);
        setSelectedRegions(['Global']);
        setSelectedCountries(['All']);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to initialize node sequence");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-card border border-border/50 rounded-[2rem] p-8 shadow-xl w-full relative overflow-visible transition-all"
    >
      <div className="flex items-center justify-between mb-8 border-b border-border/30 pb-6">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent">
            <Radio size={24} className={loading ? 'animate-pulse' : ''} />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold tracking-tight text-foreground/80">{title}</h2>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/30 ml-0.5">Surveillance Node Deployment Terminal</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {onCancel && (
            <button onClick={onCancel} className="w-10 h-10 flex items-center justify-center hover:bg-muted rounded-xl transition-all text-muted-foreground hover:text-foreground">
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
          
          {/* Column 1: Identity & Parameters */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/30 ml-1">Node Identifier</label>
              <div className="relative group/input">
                <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within/input:text-accent transition-all" size={16} />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Cluster-Primary-Edge"
                  className="w-full pl-12 pr-6 py-3 bg-muted/20 border border-border rounded-2xl focus:outline-none focus:ring-4 focus:ring-accent/5 focus:bg-muted/30 transition-all text-sm text-foreground/80 placeholder:text-muted-foreground/30"
                />
              </div>
            </div>
 
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/30 ml-1">Check Frequency</label>
              <div className="relative group/input">
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within/input:text-accent transition-all" size={16} />
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(Number(e.target.value))}
                  className="w-full pl-12 pr-10 py-3 bg-muted/20 border border-border rounded-2xl focus:outline-none focus:ring-4 focus:ring-accent/5 focus:bg-muted/30 transition-all text-sm text-foreground/80 appearance-none font-bold uppercase tracking-widest cursor-pointer"
                >
                  <option value={1}>1 Minute Cycle</option>
                  <option value={5}>5 Minute Cycle</option>
                  <option value={10}>10 Minute Cycle</option>
                  <option value={15}>15 Minute Cycle</option>
                  <option value={30}>30 Minute Cycle</option>
                  <option value={60}>1 Hour Cycle</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          {/* Column 2: Endpoint Routing */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/30 ml-1">Tactical Target URL</label>
              <div className="relative group/input">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within/input:text-accent transition-all" size={16} />
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://engine.internal/health"
                  className="w-full pl-12 pr-6 py-3 bg-muted/20 border border-border rounded-2xl focus:outline-none focus:ring-4 focus:ring-accent/5 focus:bg-muted/30 transition-all text-sm text-foreground/80 placeholder:text-muted-foreground/30"
                />
              </div>
            </div>
 
            <div className="p-4 bg-muted/5 border border-border/30 rounded-2xl flex items-center justify-between group/proxy cursor-default hover:bg-muted/10 transition-all">
               <div className="flex items-center gap-3">
                  <Shield size={16} className="text-accent/40 group-hover/proxy:text-accent transition-colors" />
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground/40 group-hover/proxy:text-foreground/60 transition-colors">Encrypted Proxy Protocol</span>
               </div>
               <div className="w-1.5 h-1.5 bg-accent/40 rounded-full animate-pulse" />
            </div>
          </div>

          {/* Column 3: Geographic Scope (Regions) */}
          <div className="space-y-2 relative">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Regional Scope</label>
            <button
              type="button"
              onClick={() => {
                setShowRegionDropdown(!showRegionDropdown);
                setShowCountryDropdown(false);
              }}
              className="w-full flex items-center justify-between px-4 py-2 bg-muted/30 border border-border rounded-xl text-sm text-foreground hover:bg-muted/50 transition-all min-h-[42px]"
            >
              <span className="truncate max-w-[150px]">{selectedRegions.join(', ')}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold bg-muted px-1.5 rounded">{selectedRegions.length}</span>
                <ChevronDown size={14} className={`transition-transform ${showRegionDropdown ? 'rotate-180' : ''}`} />
              </div>
            </button>
            
            <AnimatePresence>
              {showRegionDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute z-[100] mt-1 w-full bg-card border border-border rounded-xl shadow-2xl max-h-48 overflow-auto p-1.5"
                >
                  <button
                    type="button"
                    onClick={() => toggleRegion('Global')}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold mb-1 ${selectedRegions.includes('Global') ? 'bg-accent/10 text-accent' : 'hover:bg-muted text-muted-foreground'}`}
                  >
                    Global Coverage {selectedRegions.includes('Global') && <Check size={12} />}
                  </button>
                  <div className="h-px bg-border my-1" />
                  {WORLD_REGIONS.map(region => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => toggleRegion(region)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold ${selectedRegions.includes(region) ? 'bg-accent/10 text-accent' : 'hover:bg-muted text-muted-foreground'}`}
                    >
                      {region} {selectedRegions.includes(region) && <Check size={12} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Column 4: Geographic Scope (Countries) */}
          <div className="space-y-2 relative">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Country Granularity</label>
            <button
              type="button"
              onClick={() => {
                setShowCountryDropdown(!showCountryDropdown);
                setShowRegionDropdown(false);
              }}
              className="w-full flex items-center justify-between px-4 py-2 bg-muted/30 border border-border rounded-xl text-sm text-foreground hover:bg-muted/50 transition-all min-h-[42px]"
            >
              <span className="truncate max-w-[150px]">{selectedCountries.join(', ')}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold bg-muted px-1.5 rounded">{selectedCountries.length}</span>
                <ChevronDown size={14} className={`transition-transform ${showCountryDropdown ? 'rotate-180' : ''}`} />
              </div>
            </button>

            <AnimatePresence>
              {showCountryDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute z-[100] mt-1 w-full bg-card border border-border rounded-xl shadow-2xl max-h-48 overflow-auto p-1.5"
                >
                  <button
                    type="button"
                    onClick={() => toggleCountry('All')}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold mb-1 ${selectedCountries.includes('All') ? 'bg-accent/10 text-accent' : 'hover:bg-muted text-muted-foreground'}`}
                  >
                    All Countries {selectedCountries.includes('All') && <Check size={12} />}
                  </button>
                  <div className="h-px bg-border my-1" />
                  {ALL_COUNTRIES.map(country => (
                    <button
                      key={country}
                      type="button"
                      onClick={() => toggleCountry(country)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold ${selectedCountries.includes(country) ? 'bg-accent/10 text-accent' : 'hover:bg-muted text-muted-foreground'}`}
                    >
                      {country} {selectedCountries.includes(country) && <Check size={12} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {error && (
          <div className="p-3 bg-rose-500/5 border border-rose-500/10 rounded-xl flex items-center gap-3 text-rose-500">
            <AlertCircle size={16} />
            <p className="text-[10px] font-bold uppercase tracking-widest">{error}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-border">
          <div className="flex items-center gap-6">
            <div className="flex flex-col gap-0.5">
               <p className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-widest">Active Channels</p>
               <p className="text-xs font-bold text-foreground/80">{selectedRegions.length} Regions / {selectedCountries.length} Locales</p>
            </div>
            <div className="h-8 w-px bg-border hidden sm:block" />
            <div className="flex flex-col gap-0.5">
               <p className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-widest">Telemetry Cycle</p>
               <p className="text-xs font-bold text-foreground/80">{frequency} Minute Interval</p>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-2.5 bg-accent text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-accent/90 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 min-w-[180px]"
            >
              {loading ? <Radio size={14} className="animate-pulse" /> : <Save size={14} />}
              {initialData ? "Synchronize" : "Deploy Node"}
            </button>
          </div>
        </div>
      </form>
    </motion.div>
  );
};

export default MonitorForm;
