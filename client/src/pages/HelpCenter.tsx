import React, { useState, useMemo } from 'react';
import { HelpCircle, MessageCircle, BookOpen, ExternalLink, ChevronRight, Search, Zap, BarChart, Users, Settings, ChevronDown, MousePointer2, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const HelpCenter: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const faqs = [
    {
      id: "gs",
      category: "Getting Started",
      icon: <Zap className="text-amber-500" size={20} />,
      questions: [
        { id: "gs-1", q: "How do I install the SDK?", a: "Copy the integration snippet from the Docs page and paste it into your website <head> tag. Our universal loader handles the rest automatically." },
        { id: "gs-2", q: "What is a Project Key?", a: "It is a unique identifier (UUID) found in your project settings. It links your website traffic to your specific Aspirarise Pulse dashboard." },
        { id: "gs-3", q: "Where can I find my API credentials?", a: "Go to your Project Settings > API Keys section. You will find both your Public Key (for the SDK) and your Secret Key (for server-side evaluations)." },
        { id: "gs-4", q: "Support for React/Vue/Next.js?", a: "Yes! While the base SDK is vanilla JS, we offer official wrappers for React (v18+), Vue 3, and Next.js (Pages and App Router)." },
        { id: "gs-5", q: "Do I need to host the SDK myself?", a: "No, our global CDN (powered by Cloudflare) ensures the SDK loads from the server closest to your user for sub-50ms latency." }
      ]
    },
    {
      id: "at",
      category: "Analytics & Tracking",
      icon: <BarChart className="text-blue-500" size={20} />,
      questions: [
        { id: "at-1", q: "How long before data appears?", a: "Pulse utilizes real-time stream processing. Most events appear on your dashboard within 2-5 seconds of being triggered." },
        { id: "at-2", q: "Can I track custom events?", a: "Yes! Use `window.aspirarise.trackEvent('event_name', { metadata: 'value' })` to capture any user interaction or business metric." },
        { id: "at-3", q: "How do I track revenue and goals?", a: "Submit numeric values in the `trackEvent` metadata: `trackEvent('purchase', { amount: 99.00 })`. Our analytics engine will automatically calculate ARPU and conversion lift." },
        { id: "at-4", q: "Does Pulse track PII by default?", a: "Absolutely not. We never collect email, IP addresses, or names unless you explicitly pass them via the identified user context." },
        { id: "at-5", q: "Can I export my raw event data?", a: "Enterprise users can enable automated exports to BigQuery, Snowflake, or S3 for custom data modeling and deep-dive analysis." }
      ]
    },
    {
      id: "ex",
      category: "Experimentation",
      icon: <Users className="text-emerald-500" size={20} />,
      questions: [
        { id: "ex-1", q: "How do A/B variants work?", a: "The SDK uses a deterministic hashing algorithm. Users are consistently assigned to the same variant based on their unique Pulse ID to prevent experience flicker." },
        { id: "ex-2", q: "What are Feature Flags?", a: "Feature Flags (Signals) allow you to toggle code paths on or off at runtime without a redeploy. This enables safe canary releases and instant rollbacks." },
        { id: "ex-3", q: "What is Multi-Armed Bandit (MAB)?", a: "MAB is an advanced optimization strategy that dynamically adjusts traffic allocation toward the winning variant during the experiment to maximize conversions." },
        { id: "ex-4", q: "How can I prevent bias in tests?", a: "We recommend using our \"Mutual Exclusion\" groups to ensure a single user isn't assigned to multiple overlapping experiments that could contaminate results." },
        { id: "ex-5", q: "What statistical model do you use?", a: "We use a Bayesian Inference engine to calculate \"Probability to be Best\" and \"Expected Improvement,\" providing clearer insights than traditional Frequentist p-values." }
      ]
    },
    {
      id: "sec",
      category: "Security & Privacy",
      icon: <Shield className="text-purple-500" size={20} />,
      questions: [
        { id: "sec-1", q: "Is my user data encrypted?", a: "Yes. All data is encrypted at rest using AES-256 and in transit via TLS 1.3. We also offer Zero-Trust origin protection to prevent SDK misuse." },
        { id: "sec-2", q: "What is the Pulse Global ID?", a: "It is a non-PII, anonymized identifier generated per user. It ensures targeting consistency across sessions without storing personal information." },
        { id: "sec-3", q: "Are you GDPR/CCPA compliant?", a: "Yes. We provide a \"Consent Mode\" in the SDK that pauses data collection until the user accepts your cookie or privacy policy." },
        { id: "sec-4", q: "Can I restrict API Key domains?", a: "Yes. You can whitelist specific domains in the settings dashboard to ensure your SDK key cannot be used on unauthorized third-party websites." },
        { id: "sec-5", q: "Do you offer SSO for logging in?", a: "Enterprise plans include SAML-based Single Sign-On (SSO) integration for Okta, Azure AD, and Google Workspace." }
      ]
    },
    {
      id: "team",
      category: "Team & Billing",
      icon: <Settings className="text-slate-500" size={20} />,
      questions: [
        { id: "team-1", q: "How many team members can I add?", a: "The Starter plan includes 1 seat, Professional includes 5, and Enterprise offers unlimited seats with custom role-based access control (RBAC)." },
        { id: "team-2", q: "What happens if I exceed my quota?", a: "Your project will enter a \"soft-limit\" state. Experiments will continue to run, but new data collection may be throttled until the next billing cycle or an upgrade." },
        { id: "team-3", q: "Can I have multiple projects?", a: "Yes. You can create separate projects for Production, Staging, and Development environments to keep your experiment data clean." },
        { id: "team-4", q: "Do you offer annual discounts?", a: "Yes, committing to an annual plan provides a 20% discount compared to monthly billing on both Professional and Enterprise tiers." },
        { id: "team-5", q: "How do I cancel my subscription?", a: "You can cancel anytime from the Billing tab. Your data will remain accessible until the end of the current billing period." }
      ]
    }
  ];

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return faqs;
    const query = searchQuery.toLowerCase();
    
    return faqs.map(cat => ({
      ...cat,
      questions: cat.questions.filter(q => 
        q.q.toLowerCase().includes(query) || 
        q.a.toLowerCase().includes(query)
      )
    })).filter(cat => cat.questions.length > 0);
  }, [searchQuery]);

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-20 pb-32 animate-in fade-in slide-in-from-top-4 duration-700 px-8">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest rounded-lg mx-auto">
          <HelpCircle size={12} /> Knowledge Base v4.1
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-foreground leading-tight">Expert Assistance <br />on <span className="text-accent underline decoration-4 underline-offset-8">demand.</span></h1>
        <p className="text-lg text-muted-foreground/60 max-w-2xl mx-auto font-medium leading-relaxed">
          Comprehensive technical documentation, implementation strategies, and architectural FAQs for high-performance optimization teams.
        </p>
        <div className="max-w-2xl mx-auto relative mt-12 group">
          <div className="absolute inset-0 bg-accent/5 blur-[40px] rounded-full group-focus-within:bg-accent/10 transition-all opacity-0 group-focus-within:opacity-100" />
          <div className="relative">
            <Search className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${searchQuery ? 'text-accent' : 'text-muted-foreground/30'}`} size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search protocol documentation, architecture guides, or FAQs..."
              className="w-full bg-card border border-border/60 rounded-[1.5rem] pl-14 pr-6 py-5 text-sm font-semibold focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all shadow-2xl shadow-foreground/5 hover:border-border"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 hover:text-accent transition-colors"
              >
                Reset Search
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid md:grid-cols-3 gap-8">
        <Link to="/docs" className="p-10 bg-card border border-border/50 rounded-[2.5rem] hover:border-accent/40 transition-all hover:shadow-2xl hover:shadow-accent/5 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[50px] -mr-16 -mt-16 group-hover:bg-accent/10 transition-colors" />
          <BookOpen className="text-accent mb-6 group-hover:scale-110 transition-transform" size={32} strokeWidth={2.5} />
          <h3 className="text-xl font-bold mb-3 text-foreground">Technical Library</h3>
          <p className="text-sm text-muted-foreground/60 mb-8 font-medium leading-relaxed">Full SDK references, integration endpoints, and API lifecycle documentation.</p>
          <div className="flex items-center text-accent text-[10px] font-bold uppercase tracking-[0.2em] gap-2">
            Initialize Docs <ChevronRight size={14} strokeWidth={3} />
          </div>
        </Link>

        <Link to="/contact" className="p-10 bg-card border border-border/50 rounded-[2.5rem] hover:border-blue-500/40 transition-all hover:shadow-2xl hover:shadow-blue-500/5 group text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[50px] -mr-16 -mt-16 group-hover:bg-blue-500/10 transition-colors" />
          <MessageCircle className="text-blue-500 mb-6 group-hover:scale-110 transition-transform" size={32} strokeWidth={2.5} />
          <h3 className="text-xl font-bold mb-3 text-foreground">Direct Ops Support</h3>
          <p className="text-sm text-muted-foreground/60 mb-8 font-medium leading-relaxed">Priority escalations and strategic architectural consultations with our engineer core.</p>
          <div className="flex items-center text-blue-500 text-[10px] font-bold uppercase tracking-[0.2em] gap-2">
            Open Connection <ChevronRight size={14} strokeWidth={3} />
          </div>
        </Link>

        <div className="p-10 bg-muted/10 border border-border/30 rounded-[2.5rem] flex flex-col justify-between group">
          <div>
            <Settings className="text-muted-foreground/40 mb-6 group-hover:rotate-45 transition-transform duration-500" size={32} strokeWidth={2.5} />
            <h3 className="text-xl font-bold mb-3 text-foreground/80">Account Logic</h3>
            <p className="text-sm text-muted-foreground/50 mb-4 font-medium leading-relaxed">Monitor node consumption, project quotas, and enterprise billing telemetry.</p>
          </div>
          <Link to="/settings" className="mt-8 flex items-center text-muted-foreground/40 text-[10px] font-bold uppercase tracking-[0.2em] gap-2 hover:text-foreground transition-colors">
            Access Controls <ChevronRight size={14} strokeWidth={3} />
          </Link>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/50 pb-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-4">
              <HelpCircle className="text-accent" size={28} /> FAQ Knowledge Base
            </h2>
            <p className="text-muted-foreground/40 text-[10px] font-bold uppercase tracking-[0.2em]">Operational intelligence & common inquiries</p>
          </div>
        </div>
        
        <div className="grid gap-10 md:grid-cols-2 min-h-[400px]">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((cat) => (
              <div key={cat.id} className="space-y-6">
                <div className="flex items-center gap-3 font-bold text-base uppercase tracking-widest text-foreground/80 bg-muted/20 px-4 py-2 rounded-xl w-fit">
                  <span className="opacity-80">{cat.icon}</span>
                  {cat.category}
                </div>
                <div className="space-y-4">
                  {cat.questions.map((q) => (
                    <div 
                      key={q.id} 
                      className={`p-6 bg-card border transition-all cursor-pointer group rounded-[1.5rem] ${
                        expandedId === q.id ? 'border-accent/40 shadow-xl shadow-accent/5' : 'border-border/30 hover:border-border hover:bg-muted/5'
                      }`}
                      onClick={() => toggleAccordion(q.id)}
                    >
                      <div className="flex items-center justify-between gap-6">
                        <h4 className={`text-sm font-bold transition-colors leading-relaxed ${expandedId === q.id ? 'text-accent' : 'text-foreground/70'}`}>
                          {q.q}
                        </h4>
                        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${expandedId === q.id ? 'bg-accent/10 text-accent rotate-180' : 'bg-muted/30 text-muted-foreground/40 group-hover:bg-muted group-hover:text-muted-foreground'}`}>
                          <ChevronDown size={14} strokeWidth={3} />
                        </div>
                      </div>
                      <div className={`grid transition-all duration-300 ease-in-out ${
                        expandedId === q.id ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0'
                      }`}>
                        <div className="overflow-hidden">
                          <p className="text-sm font-medium text-muted-foreground/60 leading-relaxed border-t border-border/50 pt-5">
                            {q.a}
                          </p>
                          <div className="mt-8 flex gap-3">
                            <button className="px-5 py-2 bg-accent/5 text-[10px] font-bold text-accent rounded-xl hover:bg-accent/10 transition-colors uppercase tracking-[0.2em]">Resolutive</button>
                            <button className="px-5 py-2 bg-muted/30 text-[10px] font-bold text-muted-foreground/60 rounded-xl hover:bg-muted/50 transition-colors uppercase tracking-[0.2em]">Request Depth</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center space-y-6 bg-muted/5 rounded-[3rem] border-2 border-dashed border-border/40">
              <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center text-muted-foreground/20">
                <MousePointer2 size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-foreground/40">Query resulting in zero nodes</h3>
                <p className="text-sm text-muted-foreground/40 font-medium">Re-calibrate your search parameters or explore the technical docs.</p>
              </div>
              <button 
                onClick={() => setSearchQuery('')}
                className="px-8 py-3 bg-accent text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-accent/20 active:scale-95 transition-all"
              >
                Reset Connection
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Community / Footer */}
      <div className="p-12 lg:p-16 bg-foreground text-background rounded-[3.5rem] text-center space-y-8 relative overflow-hidden shadow-2xl shadow-foreground/20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent/20 blur-[120px] -mt-40 pointer-events-none" />
        <h3 className="text-3xl font-bold tracking-tight relative z-10">Advanced Operational Support</h3>
        <p className="text-background/60 max-w-lg mx-auto font-medium text-lg leading-relaxed relative z-10">
          Our global infrastructure team is ready to assist with high-density traffic transitions and complex optimization matrix deployments.
        </p>
        <div className="flex flex-wrap justify-center gap-6 relative z-10">
          <button className="px-10 py-5 bg-background text-foreground font-bold rounded-2xl hover:opacity-95 transition-all text-xs uppercase tracking-[0.2em] shadow-lg">
            Dispatch Support Email
          </button>
          <Link to="/docs" className="px-10 py-5 bg-background/10 border border-background/20 font-bold rounded-2xl hover:bg-background/20 transition-all text-xs uppercase tracking-[0.2em] flex items-center gap-3 backdrop-blur-md">
            API Documentation <ExternalLink size={14} strokeWidth={3} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
