import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { DataService } from '../services/dataService';
import { CONFIG } from '../config';
import ThemeToggle from '../components/ThemeToggle';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await DataService.login(formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      navigate(`/${data._id}/Dashboard`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials. Please verify your identity.');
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
      <div className="hidden md:flex bg-foreground text-background p-16 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-transparent opacity-80" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -mr-40 -mt-40" />
        
        <Link to="/" className="relative z-10 flex items-center gap-3 group w-fit">
          <div className="w-10 h-10 bg-accent text-white rounded-xl flex items-center justify-center shadow-lg shadow-accent/20 transition-transform group-hover:scale-105">
            <Zap size={20} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight uppercase">{CONFIG.APP_NAME}</span>
        </Link>

        <div className="relative z-10 space-y-8 max-w-lg">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
                Intelligence Core v2.4
            </span>
            <h2 className="text-5xl font-bold tracking-tight leading-[1.15]">
               Precision engineering for high-velocity <span className="text-accent">optimization.</span>
            </h2>
          </div>
          <p className="text-background/50 text-base font-medium leading-relaxed">
            Access the command center to analyze behavior, deploy experimental variants, and scale your conversion growth with absolute precision.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-6 items-center">
            {[
              { label: 'Latency', value: '< 1ms' },
              { label: 'Availability', value: '99.9%' },
              { label: 'Security', value: 'ISO-27001' }
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <p className="text-[9px] font-bold uppercase tracking-widest text-background/30">{stat.label}</p>
                <p className="text-xs font-bold text-background/70">{stat.value}</p>
              </div>
            ))}
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="flex items-center justify-center p-8">
        <div className="max-w-md w-full space-y-10">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight">Sign In.</h1>
            <p className="text-sm font-medium text-muted-foreground/60 leading-relaxed">Authenticate your credentials to access the pulse engine.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 ml-1">Identity Identifier (Email)</label>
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
                    <Link to="/forgot-password" title="Recover Protocol" className="text-[9px] font-bold text-accent/60 uppercase tracking-widest hover:text-accent transition-colors">Recover Access</Link>
                 </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within:text-accent transition-colors" size={18} />
                  <input 
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3.5 bg-muted/20 border border-border rounded-xl outline-none focus:border-accent focus:bg-muted/40 transition-all text-sm font-bold"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-3 p-4 bg-rose-500/5 border border-rose-500/20 text-rose-500 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                <AlertCircle size={14} className="shrink-0" /> {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-foreground text-background rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-xl shadow-foreground/5 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <>Initialize Session <ArrowRight size={16} /></>}
            </button>
          </form>

          <p className="text-center text-[11px] text-muted-foreground/60 font-bold uppercase tracking-widest pt-4">
            Unknown identity? <Link to="/register" className="text-accent hover:underline decoration-2 underline-offset-4 ml-1">Register Hub</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
