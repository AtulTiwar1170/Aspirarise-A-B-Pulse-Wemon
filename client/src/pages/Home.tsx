import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Zap, Target, BarChart3, Shield, ArrowRight, Globe, Sparkles, Code, Play, Check, X, Twitter, Github, Linkedin, Lock, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONFIG } from '../config';
import ThemeToggle from '../components/ThemeToggle';
import HelpCenter from './HelpCenter';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  const isLoggedIn = !!localStorage.getItem('token');
  const [activeModal, setActiveModal] = useState<'privacy' | 'security' | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (isLoggedIn) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return <Navigate to={`/${user?._id || 'default'}/Dashboard`} replace />;
  }


  const LegalModal = ({ type, onClose }: { type: 'privacy' | 'security', onClose: () => void }) => (
    <div className="fixed inset-0 bg-background/90 backdrop-blur-xl z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-card border border-border rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8 border-b border-border flex justify-between items-center bg-muted/20">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
              {type === 'privacy' ? <Shield className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight uppercase text-foreground">{type === 'privacy' ? 'Privacy Protocol' : 'Security Standards'}</h2>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-0.5">Directives v1.0.4</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-muted rounded-2xl transition-all hover:rotate-90 duration-300 text-muted-foreground hover:text-foreground">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-10 max-h-[60vh] overflow-y-auto text-muted-foreground space-y-6 leading-relaxed text-base font-medium">
          {type === 'privacy' ? (
            <>
              <p className="text-foreground font-bold">Your data integrity is our operational priority.</p>
              <p>At Aspirarise Pulse, we enforce absolute privacy for your experimental telemetry. All behavioral vectors captured via our SDK are anonymized at the edge and encrypted using AES-256 standards.</p>
              <p>We strictly prohibit the commoditization or sharing of your data. Our commercial model is aligned exclusively with your success metrics.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2"><Check size={14} className="text-accent" /> GDPR & CCPA Compliant Logic</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-accent" /> Instant Node Purge on Project Erasure</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-accent" /> Minimalist Session Handlers only</li>
              </ul>
            </>
          ) : (
            <>
              <p className="text-foreground font-bold">Grade-A protection for your engineering infrastructure.</p>
              <p>Our clusters are distributed across SOC2 Type II compliant environments. Every API transaction requires a cryptographically signed JWT or a Gated API Protocol, ensuring zero-trust project isolation.</p>
              <p>Continuous penetration simulations and vulnerability patching are hardcoded into our deployment pipelines.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2"><Check size={14} className="text-accent" /> End-to-end TLS 1.3 Encryption</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-accent" /> Isolated Containerized Environments</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-accent" /> Adaptive DDoS Mitigation & Rate Limiting</li>
              </ul>
            </>
          )}
        </div>
        <div className="p-8 border-t border-border bg-muted/10 flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-10 py-4 bg-foreground text-background rounded-2xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-lg active:scale-95"
          >
            Acknowledge Directives
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-accent">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/60 backdrop-blur-xl border-b border-border/50 px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-accent text-white rounded-xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-105 transition-transform">
            <Zap className="w-5.5 h-5.5" fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight uppercase text-foreground">{CONFIG.APP_NAME}</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          <a href="#features" className="text-[10px] font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-[0.2em]">Platform</a>
          <a href="#pricing" className="text-[10px] font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-[0.2em]">Pricing</a>
          <Link to="/docs" className="text-[10px] font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-[0.2em]">Documentation</Link>
          <div className="h-4 w-px bg-border/50 mx-2"></div>
          <ThemeToggle />
          <Link to="/login" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-accent transition-all ml-2">Login</Link>
          <Link to="/register" className="px-8 py-3 bg-foreground text-background rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-foreground/5">
            Initialize Access
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-4">
          <ThemeToggle />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border p-8 flex flex-col gap-8 lg:hidden z-40 shadow-2xl"
            >
              <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Platform</a>
              <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Pricing</a>
              <Link to="/docs" className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Documentation</Link>
              <div className="h-px w-full bg-border/50"></div>
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-accent">Login</Link>
              <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-5 bg-accent text-white rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] text-center shadow-xl shadow-accent/20">
                Initialize Access
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-24 px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-accent/5 blur-[120px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto text-center space-y-10 relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-[0.2em] rounded-lg">
            <Sparkles size={12} /> Optimization Infrastructure v4.1.2
          </div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.05] text-foreground">
            Engineer products <br />
            <span className="text-accent underline decoration-4 underline-offset-[12px]">users actually love.</span>
          </h1>
          <p className="text-xl text-muted-foreground/60 max-w-3xl mx-auto leading-relaxed font-medium">
            Precision-grade experimentation. Aspirarise Pulse provides the operational logic to execute complex A/B protocols and capture real-time behavioral telemetry.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <Link to="/register" className="w-full sm:w-auto px-12 py-5 bg-foreground text-background rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-2xl shadow-foreground/10">
              Begin Deployment <ArrowRight size={18} />
            </Link>
            <Link to="/docs" className="w-full sm:w-auto px-12 py-5 bg-muted/30 border border-border/50 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:bg-muted/50 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
              Read Protocol <Play size={18} fill="currentColor" className="text-accent" />
            </Link>
          </div>

          <div className="pt-24 select-none">
            <div className="max-w-6xl mx-auto p-4 bg-muted/20 border border-border/50 rounded-[3.5rem] shadow-2xl relative group">
              <div className="absolute top-0 left-16 right-16 h-1 bg-gradient-to-r from-transparent via-accent/40 to-transparent blur-sm group-hover:via-accent/60 transition-all" />
              <img
                src="/Dashboard-sample.png"
                alt="Pulse Intelligence Console"
                className="rounded-[2.5rem] w-full shadow-2xl transition-all duration-1000 border border-border/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-border/30 bg-muted/5 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center pointer-events-none">
          <div className="space-y-2">
            <h4 className="text-5xl font-bold tracking-tighter text-foreground">50M+</h4>
            <p className="text-[10px] text-muted-foreground/40 uppercase font-bold tracking-[0.2em]">Events Synchronized</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-5xl font-bold tracking-tighter text-accent">99.9%</h4>
            <p className="text-[10px] text-muted-foreground/40 uppercase font-bold tracking-[0.2em]">Cluster Uptime SLA</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-5xl font-bold tracking-tighter text-foreground">2k+</h4>
            <p className="text-[10px] text-muted-foreground/40 uppercase font-bold tracking-[0.2em]">Active Logic Nodes</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-5xl font-bold tracking-tighter text-foreground">12ms</h4>
            <p className="text-[10px] text-muted-foreground/40 uppercase font-bold tracking-[0.2em]">SDK Evaluation Latency</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-8">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
            <div className="space-y-5 max-w-2xl">
              <h2 className="text-5xl font-bold tracking-tight leading-tight text-foreground">Engineered for<br />Precision & Scale.</h2>
              <p className="text-muted-foreground/60 text-lg font-medium leading-relaxed">The high-precision experimentation engine that synchronizes with your architectural ambitions.</p>
            </div>
            <Link to="/pricing" className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent hover:text-accent/80 transition-colors flex items-center gap-2 underline decoration-2 underline-offset-8">
              Explore Capability Matrix <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Target className="text-accent w-8 h-8" />,
                title: "Protocol Mastery",
                desc: "Execute multi-variant logic chains with absolute statistical integrity. zero experience flicker across all nodes."
              },
              {
                icon: <BarChart3 className="text-blue-500 w-8 h-8" />,
                title: "Pulse Analytics",
                desc: "Monitor event pipelines and trajectory metrics without the overhead of manually querying databases."
              },
              {
                icon: <Zap className="text-amber-500 w-8 h-8" />,
                title: "Atomic Switches",
                desc: "Synchronize feature flags instantly across your entire production cluster with high-durability toggles."
              },
              {
                icon: <Code className="text-emerald-500 w-8 h-8" />,
                title: "Unified SDK",
                desc: "Micro-footprint integration. Robust support for React, Next.js, and legacy enterprise frameworks."
              },
              {
                icon: <Shield className="text-indigo-500 w-8 h-8" />,
                title: "Isolated Logic",
                desc: "Regional compliance and SOC2 data isolation standards are natively integrated into the platform core."
              },
              {
                icon: <Globe className="text-rose-500 w-8 h-8" />,
                title: "Global Mesh",
                desc: "High-performance edge distribution ensures sub-50ms experimental state resolution worldwide."
              }
            ].map((feature, i) => (
              <div key={i} className="group p-10 bg-card border border-border/50 rounded-[2.5rem] hover:border-accent/40 transition-all hover:shadow-2xl hover:shadow-foreground/5 hover:-translate-y-2">
                <div className="w-16 h-16 bg-muted/40 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent/10 group-hover:scale-110 transition-all border border-transparent group-hover:border-accent/10">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-4 text-foreground/80">{feature.title}</h3>
                <p className="text-sm text-muted-foreground/50 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto p-16 sm:p-24 bg-foreground text-background rounded-[4rem] text-center space-y-10 relative overflow-hidden shadow-2xl shadow-foreground/20">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 blur-[150px] rounded-full -mr-64 -mt-64 pointer-events-none" />
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter leading-tight relative z-10">Scale your user logic <br />with absolute confidence.</h2>
          <p className="text-background/60 text-lg max-w-xl mx-auto font-medium leading-relaxed relative z-10">Join over 2,000 engineering teams shipping higher-performing products with Aspirarise Pulse.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6 relative z-10">
            <Link to="/register" className="w-full sm:w-auto px-12 py-5 bg-background text-foreground rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:opacity-95 active:scale-[0.98] transition-all shadow-xl">
              Initialize Enterprise Cluster
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-12 pt-12 opacity-20 grayscale brightness-200">
            <div className="h-6 w-24 bg-background rounded-sm" />
            <div className="h-6 w-24 bg-background rounded-sm" />
            <div className="h-6 w-24 bg-background rounded-sm" />
            <div className="h-6 w-24 bg-background rounded-sm" />
          </div>
        </div>
      </section>

      {/* Pricing Teaser Section */}
      <section id="pricing" className="py-24 px-8 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-accent/5 rounded-[100%] blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest rounded-lg">
              <Shield size={12} strokeWidth={3} /> Global Pricing Standard
            </div>
            <h2 className="text-5xl font-bold tracking-tight text-foreground leading-[1.1]">Transparent Tiers. <br />High Performance Hardware.</h2>
            <p className="text-lg text-muted-foreground/60 max-w-2xl mx-auto font-medium leading-relaxed">
              Predictable costs for unpredictable growth. All tiers include our standard high-availability edge infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter', price: '0', description: 'Ideal for small projects and initial testing phases.',
                features: ['3 Integrated Projects', '1k Event Bandwidth', 'Basic A/B Protocols', '7-day Telemetry Log', 'Single Node Operator']
              },
              {
                name: 'Professional', price: '49', description: 'Advanced optimization tools for scaling startups.',
                features: ['Unlimited Projects', '50k Event Bandwidth', 'AI Reasoning Engine', '90-day Telemetry Log', '5 Seat Operators', 'Gated API Access'],
                popular: true
              },
              {
                name: 'Enterprise', price: '299', description: 'High-performance solutions for large organizations.',
                features: ['Custom Event Quotas', 'Persistent Telemetry', 'Dedicated Ops Engineer', 'SSO/SAML Security Log', 'Full Audit Trail', '99.99% SLA Guarantee']
              }
            ].map((tier, i) => (
              <div key={i} className={`relative p-12 rounded-[2.5rem] border transition-all flex flex-col group hover:-translate-y-2 duration-500 shadow-sm ${tier.popular ? 'border-accent bg-card shadow-2xl shadow-accent/10' : 'border-border/40 bg-card/40 backdrop-blur-md hover:bg-card hover:border-border'}`}>
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-accent text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-lg shadow-accent/20 whitespace-nowrap">
                    Recommended Node
                  </div>
                )}
                <div className="mb-10 text-left">
                  <h3 className="text-base font-bold mb-4 uppercase tracking-[0.2em] text-muted-foreground/50">{tier.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-muted-foreground/30">$</span>
                    <span className="text-5xl font-bold tracking-tight text-foreground">{tier.price}</span>
                    <span className="text-muted-foreground/30 text-[10px] font-bold uppercase tracking-widest ml-1">/ Month</span>
                  </div>
                </div>
                <div className="space-y-4 flex-1 mb-12">
                  {tier.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${tier.popular ? 'bg-accent/10 text-accent' : 'bg-muted/50 text-muted-foreground/40'}`}>
                        <Check size={12} strokeWidth={4} />
                      </div>
                      <span className="text-sm font-semibold text-foreground/70 group-hover:text-foreground transition-colors">{f}</span>
                    </div>
                  ))}
                </div>
                <Link to="/register" className={`w-full py-5 rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] transition-all text-center ${tier.popular ? 'bg-accent text-white hover:bg-accent/90 shadow-xl shadow-accent/20' : 'bg-foreground text-background hover:bg-foreground/90'}`}>
                  Initialize {tier.name}
                </Link>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="space-y-16 py-12">
            <div className="text-center space-y-3">
              <h3 className="text-3xl font-bold tracking-tight text-foreground">Deep Cluster Analytics</h3>
              <p className="text-[10px] text-muted-foreground/40 font-bold uppercase tracking-[0.2em]">Detailed technical specification audit</p>
            </div>

            <div className="bg-card border border-border/50 rounded-[3rem] overflow-hidden shadow-2xl shadow-foreground/5 backdrop-blur-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-muted/10 border-b border-border/50">
                      <th className="px-10 py-8 font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Logic Capabilities</th>
                      <th className="px-10 py-8 font-bold text-[10px] uppercase tracking-[0.2em] text-center text-muted-foreground/60">Starter</th>
                      <th className="px-10 py-8 font-bold text-[10px] uppercase tracking-[0.2em] text-center text-accent">Professional</th>
                      <th className="px-10 py-8 font-bold text-[10px] uppercase tracking-[0.2em] text-center text-muted-foreground/60">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {[
                      { f: 'Active Project Nodes', s: '3', p: 'Unlimited', e: 'Unlimited' },
                      { f: 'Event Telemetry Quota', s: '1,000', p: '50,000', e: 'Custom' },
                      { f: 'Retention Durability', s: '7 Days', p: '90 Days', e: 'Persistent' },
                      { f: 'Seat Access Protocols', s: '1', p: '5 Included', e: 'Unlimited' },
                      { f: 'AI Optimization Engine', s: 'Basic', p: 'Advanced', e: 'Custom' },
                      { f: 'Webhooks & Latency', s: false, p: 'Up to 5', e: 'Unlimited' },
                      { f: 'Gated API Keys', s: false, p: true, e: true },
                      { f: 'SSO / SAML 2.0 Auth', s: false, p: false, e: true },
                      { f: 'Audit Trail Logs', s: false, p: false, e: true },
                      { f: 'Response SLA Time', s: 'Open Source', p: '12h Email', e: '< 1h Support' },
                    ].map((row, i) => (
                      <tr key={i} className="group hover:bg-muted/5 transition-all">
                        <td className="px-10 py-6 font-bold text-foreground/70 group-hover:text-foreground text-sm">{row.f}</td>
                        <td className="px-10 py-6 text-center">
                          {typeof row.s === 'boolean' ? (row.s ? <Check className="mx-auto text-emerald-500/60" size={16} strokeWidth={3} /> : <X className="mx-auto text-muted-foreground/20" size={16} />) : <span className="text-muted-foreground/60 text-[10px] font-bold uppercase tracking-widest">{row.s}</span>}
                        </td>
                        <td className="px-10 py-6 text-center">
                          {typeof row.p === 'boolean' ? (row.p ? <Check className="mx-auto text-accent" size={20} strokeWidth={3} /> : <X className="mx-auto text-muted-foreground/20" size={18} />) : <span className="text-accent font-bold text-[11px] uppercase tracking-widest">{row.p}</span>}
                        </td>
                        <td className="px-10 py-6 text-center">
                          {typeof row.e === 'boolean' ? (row.e ? <Check className="mx-auto text-foreground/80" size={16} strokeWidth={3} /> : <X className="mx-auto text-muted-foreground/20" size={16} />) : <span className="text-foreground/80 font-bold text-[10px] uppercase tracking-widest">{row.e}</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HelpCenter />

      <Footer onLegalClick={(type) => setActiveModal(type)} />

      {activeModal && (
        <LegalModal
          type={activeModal}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
};

export default Home;
