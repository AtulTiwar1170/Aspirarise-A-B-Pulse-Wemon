import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Building2, User, MessageSquare } from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../config';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      await axios.post(`${CONFIG.API_BASE_URL}/contact`, formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error: any) {
      console.error('Contact Error:', error);
      setStatus('error');
      setErrorMessage(error.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 animate-in fade-in zoom-in duration-500">
        <div className="max-w-md w-full text-center space-y-6 bg-card border border-border p-12 rounded-[2.5rem] shadow-xl shadow-emerald-500/5">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={40} />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Inquiry Received</h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Thank you for reaching out! Our enterprise solutions team has been notified and will get back to you within 12-24 hours.
            </p>
          </div>
          <button 
            onClick={() => setStatus('idle')}
            className="w-full py-4 bg-foreground text-background font-bold rounded-2xl hover:opacity-90 transition-all uppercase tracking-widest text-xs"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-16 px-8 space-y-20 animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="flex flex-col lg:flex-row gap-20 items-start">
        <div className="flex-1 space-y-10 lg:sticky lg:top-32">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest rounded-lg">
              <Building2 size={12} /> Strategic Partnerships
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.2]">
              Let's engineer something <span className="text-accent underline decoration-4 underline-offset-8">extraordinary</span> together.
            </h1>
            <p className="text-muted-foreground/60 text-lg leading-relaxed max-w-xl font-medium">
              Ready to scale your optimization engine? Our solutions architects are standing by to discuss your custom infrastructure requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="flex items-center gap-5 p-6 bg-card border border-border/50 rounded-2xl shadow-sm hover:border-border transition-all group">
              <div className="w-12 h-12 bg-accent/5 text-accent rounded-xl flex items-center justify-center shrink-0 border border-accent/10 group-hover:bg-accent group-hover:text-white transition-all">
                <Mail size={22} />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground/40 font-bold uppercase tracking-widest mb-1">Direct Communications</p>
                <p className="font-bold text-foreground/80">enterprise@aspirarise.com</p>
              </div>
            </div>
            <div className="flex items-center gap-5 p-6 bg-muted/5 border border-border/30 rounded-2xl opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all group">
              <div className="w-12 h-12 bg-muted text-muted-foreground/60 rounded-xl flex items-center justify-center shrink-0 border border-border/20 group-hover:bg-foreground group-hover:text-background transition-all">
                <Building2 size={22} />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground/40 font-bold uppercase tracking-widest mb-1">Global Headquarters</p>
                <p className="font-bold text-foreground/60 text-sm">Tech Corridor, Bangalore, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full bg-card border border-border/50 rounded-[2.5rem] shadow-2xl shadow-foreground/5 p-10 lg:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] pointer-events-none" />
          
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               <div className="space-y-2.5">
                 <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/50 ml-1">Identity Recognition</label>
                 <div className="relative group">
                   <User className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within:text-accent transition-colors" size={18} />
                   <input 
                     type="text"
                     required
                     value={formData.name}
                     onChange={(e) => setFormData({...formData, name: e.target.value})}
                     placeholder="Your Full Name"
                     className="w-full pl-14 pr-6 py-4 bg-muted/20 border border-border/50 rounded-2xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all font-semibold text-sm placeholder:text-muted-foreground/20"
                   />
                 </div>
               </div>

               <div className="space-y-2.5">
                 <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/50 ml-1">Professional Endpoint</label>
                 <div className="relative group">
                   <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within:text-accent transition-colors" size={18} />
                   <input 
                     type="email"
                     required
                     value={formData.email}
                     onChange={(e) => setFormData({...formData, email: e.target.value})}
                     placeholder="work@company.com"
                     className="w-full pl-14 pr-6 py-4 bg-muted/20 border border-border/50 rounded-2xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all font-semibold text-sm placeholder:text-muted-foreground/20"
                   />
                 </div>
               </div>
            </div>

            <div className="space-y-2.5">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/50 ml-1">Project Requirements Matrix</label>
              <div className="relative group">
                <MessageSquare className="absolute left-5 top-6 text-muted-foreground/30 group-focus-within:text-accent transition-colors" size={18} />
                <textarea 
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Describe your cluster traffic volume, active nodes, or specific integration protocols..."
                  className="w-full pl-14 pr-6 py-5 bg-muted/20 border border-border/50 rounded-2xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all font-semibold text-sm resize-none placeholder:text-muted-foreground/20 leading-relaxed"
                ></textarea>
              </div>
            </div>

            {status === 'error' && (
              <div className="flex items-center gap-3 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-2xl text-[11px] font-bold uppercase tracking-widest">
                <AlertCircle size={16} /> {errorMessage}
              </div>
            )}

            <button 
              type="submit"
              disabled={status === 'loading'}
              className="w-full flex items-center justify-center gap-3 py-5 bg-accent text-white font-bold rounded-2xl hover:bg-accent/90 active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-accent/20 uppercase tracking-[0.2em] text-[11px]"
            >
              {status === 'loading' ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Transmit Inquiry <Send size={16} /></>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
