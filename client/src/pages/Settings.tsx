import React, { useState, useEffect } from 'react';
import { 
  User as UserIcon, 
  CreditCard, 
  Globe, 
  Lock, 
  Settings as SettingsIcon,
  Pencil,
  X,
  Save,
  Terminal,
  Copy,
  Check,
  AlertCircle,
  Zap,
  Bell,
  Eye,
  EyeOff,
  History as HistoryIcon
} from 'lucide-react';
import { CONFIG } from '../config';
import { DataService } from '../services/dataService';
import { useProject } from '../context/ProjectContext';
import Tooltip from '../components/Tooltip';
import { useToast } from '../context/ToastContext';

const Settings: React.FC = () => {
  const { showToast } = useToast();
  const { activeProjectId, activeProject, projects, refreshProjects } = useProject();
  
  const [activeTab, setActiveTab] = useState<'profile' | 'account' | 'project' | 'security' | 'preferences'>('profile');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showKey, setShowKey] = useState(false);
  
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingProject, setIsEditingProject] = useState(false);
  
  const [profileErrors, setProfileErrors] = useState<{name?: string, email?: string}>({});
  const [projectErrors, setProjectErrors] = useState<{name?: string, websiteUrl?: string}>({});
  
  const [user, setUser] = useState<any>(JSON.parse(localStorage.getItem('user') || '{}'));
  
  const [profileData, setProfileData] = useState({ name: user.name, email: user.email });
  const [projData, setProjData] = useState({ name: '', websiteUrl: '' });
  const [prefData, setPrefData] = useState({ 
    aiReports: user.preferences?.aiReports ?? true, 
    emailAlerts: user.preferences?.emailAlerts ?? false 
  });

  useEffect(() => {
    if (activeProject) {
      setProjData({ name: activeProject.name, websiteUrl: activeProject.websiteUrl });
    }
  }, [activeProject]);

  useEffect(() => {
    const controller = new AbortController();
    
    const fetchLatestUser = async () => {
      try {
        const updated = await DataService.updateProfile({}, controller.signal); 
        localStorage.setItem('user', JSON.stringify(updated));
        setUser(updated);
        setProfileData({ name: updated.name, email: updated.email });
        setPrefData({ 
          aiReports: updated.preferences?.aiReports ?? true, 
          emailAlerts: updated.preferences?.emailAlerts ?? false 
        });
      } catch (error: any) {
        if (error.name === 'CanceledError' || error.name === 'AbortError') return;
        console.error('Failed to refresh user data:', error);
      }
    };

    fetchLatestUser();
    return () => controller.abort();
  }, []);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (profileData.name === user.name && profileData.email === user.email) {
      showToast('No changes detected in profile.', 'warning');
      setIsEditingProfile(false);
      return;
    }

    const errors: {name?: string, email?: string} = {};
    if (!profileData.name.trim()) errors.name = 'Full Name required';
    if (!profileData.email.trim()) errors.email = 'Email required';
    else if (!/\S+@\S+\.\S+/.test(profileData.email)) errors.email = 'Invalid format';
    
    if (Object.keys(errors).length > 0) {
      setProfileErrors(errors);
      return;
    }
    
    setProfileErrors({});
    try {
      setLoading(true);
      const updated = await DataService.updateProfile(profileData);
      localStorage.setItem('user', JSON.stringify(updated));
      setUser(updated);
      setIsEditingProfile(false);
      window.dispatchEvent(new Event('userUpdated'));
      showToast('Profile updated successfully!', 'success');
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePreferences = async () => {
    try {
      setLoading(true);
      const updated = await DataService.updateProfile({ preferences: prefData });
      localStorage.setItem('user', JSON.stringify(updated));
      setUser(updated);
      window.dispatchEvent(new Event('userUpdated'));
      showToast('Preferences updated!', 'success');
    } catch (error) {
      console.error('Failed to update preferences:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProjectId) return;
    
    if (projData.name === activeProject?.name && projData.websiteUrl === activeProject?.websiteUrl) {
      showToast('No changes detected.', 'warning');
      setIsEditingProject(false);
      return;
    }

    const errors: {name?: string, websiteUrl?: string} = {};
    if (!projData.name.trim()) errors.name = 'Project Name required';
    if (!projData.websiteUrl.trim()) errors.websiteUrl = 'URL required';
    
    if (Object.keys(errors).length > 0) {
      setProjectErrors(errors);
      return;
    }
    
    setProjectErrors({});
    try {
      setLoading(true);
      await DataService.updateProject(activeProjectId, projData);
      refreshProjects();
      setIsEditingProject(false);
      showToast('Project updated!', 'success');
    } catch (error: any) {
      console.error('Project Update Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyKey = () => {
    if (!activeProject?.apiKey) return;
    navigator.clipboard.writeText(activeProject.apiKey);
    showToast('Success!', 'info');
  };

  const snippet = `<script 
  src="${CONFIG.API_BASE_URL}/sdk" 
  data-project-key="${activeProject?.apiKey || 'YOUR_PROJECT_ID'}"
  async>
</script>`;

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 p-4 lg:p-0">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-border/50 pb-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="bg-accent/10 border border-accent/20 text-accent px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest text-balance">
              Workspace Hub
            </span>
            <div className="flex items-center gap-2 ml-2">
               <div className="w-1.5 h-1.5 bg-accent/40 rounded-full animate-pulse" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">System Node Configuration</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
             Cluster <span className="text-accent underline decoration-4 underline-offset-8">Settings</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-5 py-2.5 bg-muted/40 border border-border/50 rounded-xl text-[10px] font-bold uppercase tracking-widest text-foreground shadow-sm">
             Allocation: <span className="text-accent ml-2">{activeProject?.plan || 'Standard'}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Navigation Sidebar */}
        <aside className="lg:w-64 space-y-1.5 shrink-0">
          {[
            { id: 'profile', name: 'Identity & Credentials', icon: UserIcon },
            { id: 'account', name: 'Subscription & Quotas', icon: CreditCard },
            { id: 'project', name: 'Workspace Logic', icon: Globe },
            { id: 'security', name: 'Security & SDK Protocol', icon: Lock },
            { id: 'preferences', name: 'System Interactivity', icon: SettingsIcon },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all text-left ${
                activeTab === tab.id 
                ? 'bg-accent text-white shadow-xl shadow-accent/20 active:scale-95' 
                : 'text-muted-foreground/60 hover:bg-muted/50 hover:text-foreground border border-transparent hover:border-border/30'
              }`}
            >
              <tab.icon size={16} strokeWidth={2.5} />
              {tab.name}
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <main className="flex-1 min-h-[550px]">
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-8 bg-card border border-border/50 rounded-[2rem] shadow-sm space-y-10 group transition-all">
                <div className="flex items-center justify-between border-b border-border/50 pb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent">
                      <UserIcon size={24} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold tracking-tight text-foreground/80">Operator Identity</h2>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30 mt-1">Global Verification Data</p>
                    </div>
                  </div>
                  <Tooltip text={isEditingProfile ? "Discard" : "Modify Credentials"} position="left">
                    <button 
                      onClick={() => setIsEditingProfile(!isEditingProfile)}
                      className="w-10 h-10 border border-border/50 rounded-xl flex items-center justify-center transition-all bg-muted/20 hover:bg-accent/5 hover:border-accent/40 hover:text-accent active:scale-95"
                    >
                      {isEditingProfile ? <X size={18} /> : <Pencil size={18} />}
                    </button>
                  </Tooltip>
                </div>

                <form onSubmit={handleUpdateProfile} className="grid gap-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 ml-1">
                        Full Identity Name
                      </label>
                      <input 
                        type="text" 
                        disabled={!isEditingProfile}
                        value={profileData.name}
                        onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                        className={`w-full px-5 py-3.5 bg-muted/20 border rounded-xl text-sm outline-none font-bold transition-all ${
                          profileErrors.name ? 'border-rose-500' : 'border-border focus:border-accent focus:bg-muted/40'
                        } ${!isEditingProfile ? 'opacity-40 cursor-not-allowed' : ''}`} 
                      />
                    </div>
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 ml-1">
                        Secure Contact Email
                      </label>
                      <input 
                        type="email" 
                        disabled={!isEditingProfile}
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        className={`w-full px-5 py-3.5 bg-muted/20 border rounded-xl text-sm outline-none font-bold transition-all ${
                          profileErrors.email ? 'border-rose-500' : 'border-border focus:border-accent focus:bg-muted/40'
                        } ${!isEditingProfile ? 'opacity-40 cursor-not-allowed' : ''}`} 
                      />
                    </div>
                  </div>
                  {isEditingProfile && (
                    <div className="flex justify-end pt-4 border-t border-border mt-4">
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="bg-accent text-white px-8 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-accent/90 shadow-lg shadow-accent/20 flex items-center gap-2 transition-all"
                      >
                        <Save size={16} /> {loading ? 'Processing...' : 'Verify & Save'}
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          )}

          {activeTab === 'account' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div className="p-8 bg-card border border-border/50 rounded-[2rem] shadow-sm space-y-10 group transition-all">
                 <div className="flex items-center gap-4 border-b border-border/50 pb-6">
                    <div className="w-12 h-12 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent">
                      <CreditCard size={24} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold tracking-tight text-foreground/80">Quotas & Allocation</h2>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30 mt-1">Resource Consumption Metrics</p>
                    </div>
                 </div>

                 <div className="p-8 bg-muted/20 border border-dashed border-border/50 rounded-[1.5rem] flex flex-col md:flex-row items-center justify-between gap-6 transition-all hover:bg-muted/30">
                  <div className="space-y-1.5 text-center md:text-left">
                    <h3 className="font-bold text-sm text-foreground/80">Cluster Deployment Limit</h3>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">Synchronized Nodes: {projects.length} detected</p>
                  </div>
                  <button className="px-8 py-3 bg-foreground text-background rounded-xl text-[10px] font-bold uppercase tracking-widest hover:opacity-90 shadow-xl shadow-foreground/5 transition-all active:scale-95">
                    Expand Infrastructure
                  </button>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="p-6 bg-muted/10 border border-border/30 rounded-2xl group hover:border-accent/20 transition-all">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/30 mb-1.5">Active Operational Tier</p>
                    <p className="text-lg font-bold text-accent tracking-tight">{activeProject?.plan || 'Standard Node'}</p>
                  </div>
                  <div className="p-6 bg-muted/10 border border-border/30 rounded-2xl group hover:border-accent/20 transition-all">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/30 mb-1.5">Billing Protocol ID</p>
                    <p className="text-lg font-bold uppercase tracking-tight text-foreground/80">Net-30 / Monthly Cycle</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'project' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-8 bg-card border border-border/50 rounded-[2rem] shadow-sm space-y-10 group transition-all">
                <div className="flex items-center justify-between border-b border-border/50 pb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent">
                      <Globe size={24} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold tracking-tight text-foreground/80">Workspace Configuration</h2>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30 mt-1">Directing <span className="text-accent font-bold opacity-100">{activeProject?.name}</span></p>
                    </div>
                  </div>
                  <Tooltip text={isEditingProject ? "Discard" : "Modify Workspace"} position="left">
                    <button 
                      onClick={() => setIsEditingProject(!isEditingProject)}
                      className="w-10 h-10 border border-border/50 rounded-xl flex items-center justify-center transition-all bg-muted/20 hover:bg-accent/5 hover:border-accent/40 hover:text-accent active:scale-95"
                    >
                      {isEditingProject ? <X size={18} /> : <Pencil size={18} />}
                    </button>
                  </Tooltip>
                </div>

                <form onSubmit={handleUpdateProject} className="grid gap-10">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/40 ml-1">
                        Workspace Alias
                      </label>
                      <input 
                        type="text" 
                        disabled={!isEditingProject}
                        value={projData.name}
                        onChange={(e) => setProjData({...projData, name: e.target.value})}
                        className={`w-full px-6 py-4 bg-muted/20 border rounded-2xl text-sm outline-none font-bold transition-all ${
                          projectErrors.name ? 'border-rose-500' : 'border-border/50 focus:border-accent focus:bg-muted/40'
                        } ${!isEditingProject ? 'opacity-40 cursor-not-allowed' : ''}`} 
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/40 ml-1">
                        Logic Endpoint
                      </label>
                      <input 
                        type="url" 
                        disabled={!isEditingProject}
                        value={projData.websiteUrl}
                        onChange={(e) => setProjData({...projData, websiteUrl: e.target.value})}
                        className={`w-full px-6 py-4 bg-muted/20 border rounded-2xl text-sm outline-none font-bold transition-all ${
                          projectErrors.websiteUrl ? 'border-rose-500' : 'border-border/50 focus:border-accent focus:bg-muted/40'
                        } ${!isEditingProject ? 'opacity-40 cursor-not-allowed' : ''}`} 
                      />
                    </div>
                  </div>
                  {isEditingProject && (
                    <div className="flex justify-end pt-6 border-t border-border/50">
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="bg-accent text-white px-10 py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-accent/90 shadow-xl shadow-accent/20 flex items-center gap-3 transition-all active:scale-95"
                      >
                        <Save size={16} /> {loading ? 'Synchronizing...' : 'Deploy Updates'}
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300 text-balance">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="p-8 bg-card border border-border/50 rounded-[2rem] shadow-sm space-y-6 flex flex-col justify-between group transition-all">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent">
                        <Lock size={24} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-tight text-foreground/80">Access Protocol Key</h4>
                        <p className="text-[9px] text-muted-foreground/30 uppercase tracking-widest font-bold">Encrypted Workspace Identifier</p>
                      </div>
                    </div>
                    <div className="relative group/key">
                      <input 
                        type={showKey ? "text" : "password"} 
                        readOnly
                        value={activeProject?.apiKey || ''}
                        className="w-full px-6 py-4 bg-muted/20 border border-border/50 rounded-2xl text-xs font-mono font-bold text-accent outline-none pr-24 transition-all focus:bg-muted/30"
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2">
                        <button 
                          onClick={() => setShowKey(!showKey)}
                          className="p-2 hover:bg-muted/50 rounded-xl transition-all text-muted-foreground/40 hover:text-foreground active:scale-90"
                        >
                          {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                        <button 
                          onClick={handleCopyKey}
                          className="p-2 hover:bg-muted/50 rounded-xl transition-all text-muted-foreground/40 hover:text-foreground active:scale-90"
                        >
                          <Copy size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-rose-500/40 font-bold px-2">
                    <AlertCircle size={14} />
                    <span className="text-[9px] uppercase tracking-widest">Confidential Security Parameter</span>
                  </div>
                </div>

                <div className="p-8 bg-card border border-border/50 rounded-[2rem] shadow-sm space-y-6 relative overflow-hidden group flex flex-col justify-between transition-all">
                  <Terminal size={140} className="absolute -top-10 -right-10 opacity-[0.02] text-accent pointer-events-none group-hover:scale-110 transition-transform duration-500" />
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-tight text-foreground/80">SDK Integration</h3>
                      <p className="text-[9px] text-muted-foreground/30 mt-1 uppercase tracking-widest font-bold">Client-Side Signal Protocol</p>
                    </div>
                    <div className="relative">
                      <pre className="p-5 bg-muted/20 border border-border/50 rounded-2xl text-[10px] font-mono overflow-x-auto text-accent/80 leading-relaxed shadow-inner">
                        {snippet}
                      </pre>
                      <button 
                        onClick={() => handleCopy(snippet)}
                        className="absolute top-2 right-2 p-2.5 bg-card/80 border border-border/50 rounded-xl hover:border-accent/40 transition-all active:scale-90 shadow-sm backdrop-blur-sm"
                      >
                        {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} className="text-muted-foreground/40" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-amber-500/40 font-bold px-2">
                    <AlertCircle size={14} />
                    <span className="text-[9px] uppercase tracking-widest">Deployment in Global Header Hierarchy</span>
                  </div>
                </div>
              </div>

              {/* Login Ledger Table */}
              <div className="bg-card border border-border/50 rounded-[2rem] shadow-sm overflow-hidden group transition-all">
                <div className="p-8 border-b border-border/50 flex items-center justify-between bg-muted/5">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-foreground/80">Operational Audit Ledger</h3>
                    <p className="text-[10px] font-bold text-muted-foreground/30 uppercase tracking-widest mt-1">Verified Session History</p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/5 rounded-full border border-emerald-500/10">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest">Nodes Synchronized</span>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-muted/10 border-b border-border/30">
                        <th className="px-8 py-5 font-bold uppercase tracking-widest text-muted-foreground/30 text-[9px]">Temporal Timestamp</th>
                        <th className="px-8 py-5 font-bold uppercase tracking-widest text-muted-foreground/30 text-[9px]">Origin IP Address</th>
                        <th className="px-8 py-5 font-bold uppercase tracking-widest text-muted-foreground/30 text-[9px]">Terminal Agent</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      {user.loginHistory?.length > 0 ? (
                        user.loginHistory.map((log: any, i: number) => (
                          <tr key={i} className="group/row hover:bg-muted/20 transition-all">
                            <td className="px-8 py-5 font-bold text-foreground/60 group-hover/row:text-foreground transition-colors">{new Date(log.timestamp).toLocaleString()}</td>
                            <td className="px-8 py-5 font-mono text-accent/50 group-hover/row:text-accent transition-colors">{log.ip || '127.0.0.1'}</td>
                            <td className="px-8 py-5 text-muted-foreground/30 truncate max-w-[240px] group-hover/row:text-muted-foreground/60 transition-colors text-[10px]" title={log.device}>{log.device || 'System Browser'}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={3} className="px-8 py-24 text-center">
                             <div className="flex flex-col items-center gap-4">
                               <div className="w-12 h-12 bg-muted/10 rounded-2xl flex items-center justify-center text-muted-foreground/20">
                                 <HistoryIcon size={24} />
                               </div>
                               <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/20">Audit Trail Nullified</p>
                             </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-8 bg-card border border-border/50 rounded-[2rem] shadow-sm space-y-10 group transition-all">
                <div className="flex items-center gap-4 border-b border-border/50 pb-6">
                  <div className="w-12 h-12 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent">
                    <Bell size={24} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold tracking-tight text-foreground/80">System Interaction</h2>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30 mt-1">Operational Signal Protocols</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { id: 'aiReports', name: 'Intelligence Summary Feed', desc: 'Weekly AI-synthesized trajectory insights and variant audits.', enabled: prefData.aiReports },
                    { id: 'emailAlerts', name: 'Direct Signal Transmission', desc: 'Instant tactical notifications via verified secure channels.', enabled: prefData.emailAlerts },
                  ].map((pref) => (
                    <div key={pref.id} className="flex items-center justify-between p-6 bg-muted/10 border border-border/30 rounded-2xl transition-all group/pref hover:border-accent/30 hover:bg-muted/20">
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm tracking-tight text-foreground/80">{pref.name}</h4>
                        <p className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">{pref.desc}</p>
                      </div>
                      <button 
                        onClick={() => setPrefData({...prefData, [pref.id as any]: !pref.enabled})}
                        className={`w-12 h-6.5 rounded-full transition-all relative flex items-center px-1 border border-border/50 ${pref.enabled ? 'bg-accent border-accent/20' : 'bg-muted/40'}`}
                      >
                        <div className={`w-4.5 h-4.5 bg-white rounded-full shadow-lg transition-all transform ${pref.enabled ? 'translate-x-[1.4rem]' : 'translate-x-0'} active:scale-75`} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end pt-6 border-t border-border/50">
                  <button 
                    onClick={handleUpdatePreferences}
                    disabled={loading}
                    className="bg-accent text-white px-10 py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-accent/90 shadow-xl shadow-accent/20 transition-all flex items-center gap-3 active:scale-95"
                  >
                    <Save size={16} /> {loading ? 'Processing...' : 'Sync Preferences'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Settings;
