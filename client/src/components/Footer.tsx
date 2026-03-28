import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Twitter, Github, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { CONFIG } from '../config';

interface FooterProps {
  onLegalClick?: (type: 'privacy' | 'security') => void;
}

const Footer: React.FC<FooterProps> = ({ onLegalClick }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubscribed(true);
    setEmail('');

    // Reset after 3 seconds
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  return (
    <footer className="py-20 px-4 sm:px-8 border-t border-border mt-12 sm:mt-20 relative overflow-hidden bg-muted/5">
      {/* Background Micro-elements */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-border/50 via-transparent to-transparent"></div>
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-border/50 via-transparent to-transparent"></div>

      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16">
          {/* Brand Column */}
          <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 group w-fit cursor-pointer">
              <div className="w-10 h-10 bg-accent text-white rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12 group-hover:scale-110 shadow-lg shadow-accent/20">
                <Zap size={22} fill="currentColor" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic">{CONFIG.APP_NAME}</span>
            </div>
            <p className="text-xs text-muted-foreground max-w-[280px] leading-relaxed font-bold uppercase tracking-widest opacity-60">
              The world's most aggressive optimization platform for high-velocity teams.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-card border border-border rounded-xl hover:text-accent transition-all hover:-translate-y-1 hover:shadow-lg"><Twitter size={20} /></a>
              <a href="#" className="p-3 bg-card border border-border rounded-xl hover:text-accent transition-all hover:-translate-y-1 hover:shadow-lg"><Github size={20} /></a>
              <a href="#" className="p-3 bg-card border border-border rounded-xl hover:text-accent transition-all hover:-translate-y-1 hover:shadow-lg"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Platform Links */}
          <div className="space-y-6 text-center md:text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Platform</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <li><Link to="/docs" className="hover:text-foreground transition-colors">SDK Documentation</Link></li>
              <li><Link to="/pricing" className="hover:text-foreground transition-colors">Pricing Plans</Link></li>
              <li><Link to="/support" className="hover:text-foreground transition-colors">Help Center</Link></li>
              <li><Link to="/api" className="hover:text-foreground transition-colors opacity-40 cursor-not-allowed">API Status</Link></li>
            </ul>
          </div>

          {/* Legal / Company */}
          <div className="space-y-6 text-center md:text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Enterprise</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <li><button onClick={() => onLegalClick?.('privacy')} className="hover:text-foreground transition-colors">Privacy Protocol</button></li>
              <li><button onClick={() => onLegalClick?.('security')} className="hover:text-foreground transition-colors">Security Standards</button></li>
              <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact Sales</Link></li>
              <li><Link to="/terms" className="hover:text-foreground transition-colors opacity-40 cursor-not-allowed">Master Terms</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-6 text-center md:text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Stay Optimized</h4>
            <p className="text-xs text-muted-foreground font-medium leading-relaxed">
              Get weekly optimization insights and hardware-level performance tips.
            </p>
            <form onSubmit={handleSubscribe} className="relative group">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ENGINEERING@EMAIL.COM"
                required
                disabled={isSubscribed || isSubmitting}
                className="w-full bg-card border-2 border-border rounded-2xl px-4 py-4 pr-12 text-[10px] font-black tracking-widest focus:outline-none focus:border-accent transition-all placeholder:text-muted-foreground/30 uppercase"
              />
              <button 
                type="submit"
                disabled={isSubscribed || isSubmitting}
                className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  isSubscribed 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-foreground text-background hover:bg-accent hover:text-white'
                }`}
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                ) : isSubscribed ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </form>
            {isSubscribed && (
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-500 animate-in fade-in slide-in-from-top-1">
                CONNECTED. PREPARE FOR INSIGHTS.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground/30 italic text-center md:text-left">
            © 2026 {CONFIG.APP_NAME.toUpperCase()} ENGINE. OPTIMIZED FOR SCALE.
          </div>
          <div className="flex gap-8 text-[8px] font-black uppercase tracking-widest text-muted-foreground/40">
            <span className="cursor-default">SYSTEM STATUS: OPTIMAL</span>
            <span className="cursor-default">LATENCY: 42MS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
