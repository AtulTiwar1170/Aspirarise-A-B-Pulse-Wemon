import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, User, ArrowRight, AlertCircle, Loader2, ShieldCheck, Sparkles, Globe } from 'lucide-react';
import { DataService } from '../services/dataService';
import { CONFIG } from '../config';
import ThemeToggle from '../components/ThemeToggle';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const generatePassword = () => {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let password = "";
    for (let i = 0; i < 16; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setFormData({ ...formData, password });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await DataService.register(formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      navigate(`/${data._id}/Dashboard`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Identity creation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 animate-in fade-in duration-1000 relative bg-background">
      {/* Floating Theme Toggle */}
      <div className="absolute top-8 right-8 z-50">
        <ThemeToggle />
      </div>

      {/* Left Side: Branding */}
      <div className="hidden md:flex bg-accent text-white p-16 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-transparent opacity-40 z-[1]" />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] -ml-60 -mt-60 z-0" />
        
        <Link to="/" className="relative z-10 flex items-center gap-3 group w-fit">
          <div className="w-10 h-10 bg-white text-accent rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
            <Zap size={20} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight uppercase">{CONFIG.APP_NAME}</span>
        </Link>

        <div className="relative z-10 space-y-8 max-w-lg">
          <div className="space-y-4">
             <span className="inline-block px-3 py-1 bg-white/10 border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
                Global Deployment Network
            </span>
            <h2 className="text-5xl font-bold tracking-tight leading-[1.15]">
               Accelerate your growth cycle with <span className="opacity-70">precision data.</span>
            </h2>
          </div>
          <p className="text-white/70 text-base font-medium leading-relaxed">
            Deploy feature flags, initiate multivariate tests, and capture tactical telemetry across your entire infrastructure in minutes.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-6">
          <div className="flex -space-x-3">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-10 h-10 rounded-xl border-2 border-accent bg-white/10 backdrop-blur-md flex items-center justify-center">
                 <User size={14} className="opacity-40" />
              </div>
            ))}
          </div>
          <div>
             <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 leading-tight">Trusted by 2,500+ Engineering Units</p>
             <div className="flex items-center gap-1 mt-1 text-[9px] font-bold text-white/40 uppercase tracking-widest">
                <Globe size={10} /> Global Infrastructure
             </div>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="flex items-center justify-center p-8">
        <div className="max-w-md w-full space-y-10">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight">Initialize Hub.</h1>
            <p className="text-sm font-medium text-muted-foreground/60 leading-relaxed">Create your operator credentials to join the network.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">
              <div className="space-y-2.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 ml-1">Universal Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within:text-accent transition-colors" size={18} />
                  <input 
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter full identity name"
                    className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-xl outline-none focus:border-accent focus:bg-muted/40 transition-all text-sm font-bold"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 ml-1">Secure Email Node</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within:text-accent transition-colors" size={18} />
                  <input 
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="name@company.com"
                    className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-xl outline-none focus:border-accent focus:bg-muted/40 transition-all text-sm font-bold"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">Access Protocol (Password)</label>
                  <button 
                    type="button"
                    onClick={generatePassword}
                    className="text-[9px] font-bold text-accent/60 uppercase tracking-widest hover:text-accent transition-colors flex items-center gap-1.5"
                  >
                    <Sparkles size={10} /> Suggest Protocol
                  </button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within:text-accent transition-colors" size={18} />
                  <input 
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    placeholder="Initialize strong password"
                    className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-xl outline-none focus:border-accent focus:bg-muted/40 transition-all text-sm font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5 bg-muted/20 border border-border rounded-2xl group hover:border-accent/10 transition-all">
               <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <ShieldCheck size={20} />
               </div>
               <p className="text-[10px] text-muted-foreground/60 leading-relaxed font-bold uppercase tracking-widest">
                 Protocol: By establishing this node, you agree to the Global Terms of Service and Privacy Annex.
               </p>
            </div>

            {error && (
              <div className="flex items-center gap-3 p-4 bg-rose-500/5 border border-rose-500/20 text-rose-500 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                <AlertCircle size={14} className="shrink-0" /> {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-accent text-white rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-xl shadow-accent/20 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <>Initialize Account <ArrowRight size={16} /></>}
            </button>
          </form>

          <p className="text-center text-[11px] text-muted-foreground/60 font-bold uppercase tracking-widest pt-4">
            Existing operator? <Link to="/login" className="text-accent hover:underline decoration-2 underline-offset-4 ml-1">Sign In Node</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
