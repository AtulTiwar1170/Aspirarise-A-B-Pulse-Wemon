import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Code, Zap, BarChart3, Shield, Terminal, Copy, Check,
  Layers, Layout, MousePointer2, AlertCircle, PlayCircle, Target, Lock
} from 'lucide-react';
import { CONFIG } from '../config';

const Docs: React.FC = () => {
  const { userId } = useParams();
  const [copied, setCopied] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'vanilla' | 'react' | 'angular' | 'vue'>('vanilla');

  const projects = JSON.parse(localStorage.getItem('projects') || '[]');
  const projectKey = projects[0]?.apiKey || 'YOUR_PROJECT_KEY';
  const cdnUrl = "https://cdn.aspirarise.com/pulse.v1.js";

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const CodeBlock = ({ code, id, language = 'javascript', explanation }: { code: string; id: string; language?: string; explanation?: string[] }) => (
    <div className="space-y-4 my-6">
      <div className="relative group rounded-xl overflow-hidden border border-border/40 bg-muted/10 shadow-sm">
        <div className="flex items-center justify-between px-4 py-1.5 bg-muted/20 border-b border-border/40">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">{language}</span>
          <button
            onClick={() => handleCopy(code, id)}
            className="p-1 hover:text-accent transition-colors"
          >
            {copied === id ? <Check size={14} className="text-emerald-500" /> : <Copy size={13} className="text-muted-foreground/40" />}
          </button>
        </div>
        <pre className="p-5 text-[11px] font-mono overflow-x-auto whitespace-pre text-foreground/80 leading-relaxed">
          {code}
        </pre>
      </div>
      {explanation && (
        <div className="pl-4 border-l-2 border-accent/20 space-y-2 mt-4 ml-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent/60">Logic Breakdown</p>
          <div className="space-y-1.5">
            {explanation.map((line, index) => (
              <p key={index} className="text-[11px] text-muted-foreground/80 leading-relaxed">
                <span className="font-bold text-foreground/60 mr-2">#{index + 1}</span> {line}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const PublicHeader = () => {
    if (userId) return null;

    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 bg-accent text-white rounded-xl flex items-center justify-center shadow-lg shadow-accent/20 transition-transform group-hover:scale-105">
                <Zap size={18} fill="currentColor" />
              </div>
              <span className="text-lg font-bold tracking-tight uppercase">{CONFIG.APP_NAME}</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <a href="#intro" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">Introduction</a>
              <a href="#quick-start" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">Integration</a>
              <a href="#api" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">API Node</a>
              <a href="#security" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">Security</a>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/support" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-all">Support Center</Link>
            <div className="h-4 w-px bg-border/50 mx-2" />
            <Link
              to="/login"
              className="px-6 py-2 bg-foreground text-background text-[10px] font-bold uppercase tracking-widest rounded-xl hover:opacity-90 shadow-xl shadow-foreground/5 transition-all"
            >
              Initialize Console
            </Link>
          </div>
        </div>
      </nav>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader />
      <div className={`max-w-7xl mx-auto px-8 ${userId ? 'pt-6' : 'pt-32'} pb-20`}>
        {/* Main Content Header */}
        <div className="animate-in fade-in slide-in-from-top-4 duration-700 mb-16 border-b border-border/30 pb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-accent/60 text-[10px] font-bold uppercase tracking-widest">
                <Zap size={14} /> Intelligence Infrastructure v2.4
              </div>
              <h1 className="text-4xl font-bold tracking-tight leading-tight text-foreground">
                Feature Management <span className="text-accent italic font-medium">&</span> Behavior Telemetry
              </h1>
              <p className="text-base text-muted-foreground/60 max-w-2xl font-medium leading-relaxed">
                Integrate professional behavior tracking and variant evaluation in under 120 seconds. Precision whitepaper for modern web architecture.
              </p>
            </div>
            {!userId && (
              <Link
                to="/register"
                className="px-8 py-2.5 bg-accent text-white font-bold rounded-xl hover:opacity-90 transition-all text-center text-[10px] uppercase tracking-widest shadow-lg shadow-accent/20"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 relative items-start">
          {/* Navigation Sidebar- Fixed on Desktop */}
          <aside className="hidden lg:block space-y-1 sticky top-32 self-start h-[calc(100vh-10rem)] overflow-y-auto pr-6 custom-scrollbar border-r border-border/40">
            <p className="text-[10px] font-bold uppercase text-muted-foreground/30 tracking-widest mb-6 px-3">Manifest Content</p>
            {[
              { id: 'intro', label: '1. Introduction', icon: Layers },
              { id: 'quick-start', label: '2. Integration Path', icon: Zap },
              { id: 'api', label: '3. Core SDK Matrix', icon: Terminal },
              { id: 'flags', label: '4. Logical Toggles', icon: Layout },
              { id: 'analytics', label: '5. Signal Telemetry', icon: BarChart3 },
              { id: 'ab-test', label: '6. Variant Control', icon: Layers },
              { id: 'frameworks', label: '7. Environment Agnosticism', icon: Code },
              { id: 'examples', label: '8. Implementation Labs', icon: PlayCircle },
              { id: 'security', label: '9. Security Protocol', icon: Shield },
              { id: 'navigation', label: '10. Console Geometry', icon: MousePointer2 },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-[11px] font-bold uppercase tracking-widest text-muted-foreground/50 hover:text-accent hover:bg-accent/5 group"
              >
                <item.icon size={14} className="group-hover:text-accent transition-colors opacity-40 group-hover:opacity-100" />
                {item.label}
              </a>
            ))}
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-24">

            {/* Section: Introduction */}
            <section id="intro" className="space-y-8 scroll-mt-24">
              <div className="space-y-6">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tight text-foreground/80">1. Architectural Thesis</h2>
                  <p className="text-base text-muted-foreground/80 leading-relaxed font-medium">
                    Aspirarise is a <strong className="text-foreground">Universal Feature Management & Real-Time Analytics Platform</strong>. It provides engineering teams with the infrastructure to deliver software with absolute confidence and data-driven precision.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 pt-4">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                      <Target size={14} /> Mission Protocol
                    </h4>
                    <p className="text-[13px] text-muted-foreground/60 leading-relaxed">
                      Our objective is to <strong className="text-foreground/70">decouple Deployment from Release</strong>. By separating these lifecycles, you can ship code to production 50x faster, manage risk with instant kill-switches, and validate every logic-path through granular A/B testing.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-500/80 flex items-center gap-2">
                      <Shield size={14} /> Service Matrix
                    </h4>
                    <ul className="space-y-3 text-[13px] text-muted-foreground/60">
                      <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40" /> Feature Flagging: Dynamic toggle management.</li>
                      <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40" /> A/B Testing: Multi-variant experiment engine.</li>
                      <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40" /> Pulse Analytics: Deep-behavioral tracking.</li>
                      <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40" /> Domain Whitelisting: Enterprise-grade security.</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="h-px bg-border/30 w-full" />
            </section>

            {/* Section: Quick Start */}
            <section id="quick-start" className="space-y-8 scroll-mt-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground/80 flex items-center gap-3">
                  <Zap className="text-accent/60" size={24} /> 2. Integration Protocol
                </h2>
                <p className="text-base text-muted-foreground/60 font-medium leading-relaxed">
                  The <strong className="text-foreground/70">Pulse Line</strong> connects your frontend directly to our evaluation engine via a secure, global edge network. Follow these steps for immediate deployment.
                </p>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-3 gap-8 pb-4">
                  {[
                    { step: 1, title: 'Inclusion', desc: 'Copy the SDK script into your core HTML <head>.' },
                    { step: 2, title: 'Authorization', desc: 'Inject your Project ID into the data-pulse-token attribute.' },
                    { step: 3, title: 'Validation', desc: 'Refresh your environment to pair with active experiments.' },
                  ].map((s) => (
                    <div key={s.step} className="space-y-2">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-accent/50">Step 0{s.step}</p>
                      <h4 className="text-[13px] font-bold text-foreground/70">{s.title}</h4>
                      <p className="text-[11px] text-muted-foreground/60 leading-relaxed font-medium">{s.desc}</p>
                    </div>
                  ))}
                </div>
                <CodeBlock
                  id="cdn"
                  language="html"
                  code={`<script \n  src="${cdnUrl}" \n  data-pulse-token="${projectKey}"\n  async>\n</script>`}
                  explanation={[
                    "Fetches the SDK client from our global CDN edge nodes.",
                    "Primary script destination for the Aspirarise logic.",
                    "Secure Project Token for dashboard synchronization.",
                    "Prevents render-blocking for optimized LCP/FCP performance.",
                    "Standard script termination."
                  ]}
                />
              </div>
              <div className="h-px bg-border/30 w-full" />
            </section>

            {/* Section: API Reference */}
            <section id="api" className="space-y-10 scroll-mt-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground/80 flex items-center gap-3">
                  <Terminal className="text-amber-500/60" size={24} /> 3. SDK Matrix Reference
                </h2>
                <p className="text-base text-muted-foreground/60 font-medium leading-relaxed">
                  The <code className="text-foreground/70 font-bold bg-muted/50 px-1 rounded">window.aspirarise</code> object is your primary interface. This technical matrix defines all available properties and evaluation methods.
                </p>
              </div>

              <div className="grid gap-1 border-t border-border/30">
                {[
                  {
                    method: '.getFeature(key)',
                    desc: 'Evaluates a feature signal for the current user context.',
                    params: 'key (string): The unique signal key.',
                    returns: 'boolean | object: The evaluation result.',
                    type: 'Boolean/AB',
                    color: 'amber'
                  },
                  {
                    method: '.getFeatures()',
                    desc: 'Returns a complete map of all active signals for the user.',
                    returns: 'object: Dictionary of active keys/values.',
                    type: 'Batch',
                    color: 'sky'
                  },
                  {
                    method: '.trackEvent(name, meta?)',
                    desc: 'Records a custom user interaction for telemetry.',
                    params: 'name (string), meta (object?): Context data.',
                    returns: 'void',
                    type: 'Analytics',
                    color: 'emerald'
                  },
                  {
                    method: '.identify(id, traits?)',
                    desc: 'Links a user identity for persistent variant targeting.',
                    params: 'id (string), traits (object?): User properties.',
                    returns: 'void',
                    type: 'Identity',
                    color: 'indigo'
                  }
                ].map((api, idx) => (
                  <div key={idx} className="group py-8 border-b border-border/30 hover:bg-muted/5 transition-colors px-4 -mx-4 rounded-xl">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                      <div className="space-y-4 flex-1">
                        <div className="flex items-center gap-4">
                          <h4 className="text-base font-bold font-mono text-foreground/80">{api.method}</h4>
                          <span className={`px-2 py-0.5 bg-${api.color}-500/10 text-${api.color}-500/70 rounded-md text-[9px] font-bold uppercase tracking-widest`}>
                            {api.type}
                          </span>
                        </div>
                        <p className="text-[13px] text-muted-foreground/70 font-medium leading-relaxed max-w-2xl">{api.desc}</p>
                        <div className="grid sm:grid-cols-2 gap-8 pt-2">
                          {api.params && (
                            <div className="space-y-1">
                              <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40">Parameters</p>
                              <p className="text-[11px] text-foreground/60 font-mono"><code>{api.params}</code></p>
                            </div>
                          )}
                          <div className="space-y-1">
                            <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40">Return Value</p>
                            <p className="text-[11px] text-foreground/60 font-mono"><code>{api.returns}</code></p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 py-4">
                  {[
                    { method: '.sendEvents()', desc: 'Forces an immediate batch-send of all queued tracking signals.' },
                    { method: '.getVariant(key)', desc: 'Retrieve the active variant name for the assigned experiment cohort.' },
                    { method: '.reset()', desc: 'Resets local identity and clears cached variants for secure logout.' },
                    { method: '.initialized', desc: 'Boolean indicating successful SDK hydration and CDN handshake.' },
                    { method: '.isAnonymous', desc: 'Identifies if the current session lacks a persistent User ID.' },
                    { method: '.getSessionId()', desc: 'Returns the unique cryptographic string for the active session.' },
                  ].map((item) => (
                    <div key={item.method} className="space-y-2">
                       <h5 className="font-bold font-mono text-[13px] text-foreground/70">{item.method}</h5>
                       <p className="text-[11px] text-muted-foreground/60 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-12 py-6">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-violet-500/70">Lifecycle Events</h4>
                    <div className="space-y-4">
                       <div className="space-y-1">
                         <p className="font-mono text-[12px] font-bold">.onMetadataChange(cb)</p>
                         <p className="text-[11px] text-muted-foreground/50">Listens for global project configuration shifts.</p>
                       </div>
                       <div className="space-y-1">
                         <p className="font-mono text-[12px] font-bold">.onError(callback)</p>
                         <p className="text-[11px] text-muted-foreground/50">Centralized handler for CDN reachability and auth failures.</p>
                       </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-amber-500/70">Polling Control</h4>
                    <div className="space-y-4">
                       <div className="space-y-1">
                         <p className="font-mono text-[12px] font-bold">.setAutoRefresh(bool, ms?)</p>
                         <p className="text-[11px] text-muted-foreground/50">Configures the background synchronization frequency.</p>
                       </div>
                       <div className="space-y-1">
                         <p className="font-mono text-[12px] font-bold">.refreshFeature(key)</p>
                         <p className="text-[11px] text-muted-foreground/50">Forces a high-priority sync for a critical logic gate.</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-px bg-border/30 w-full" />
            </section>

            {/* Section: Feature Flags */}
            <section id="flags" className="space-y-8 scroll-mt-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground/80 flex items-center gap-3">
                  <Layout className="text-sky-500/60" size={24} /> 4. Logical Toggle Orchestration
                </h2>
                <p className="text-base text-muted-foreground/60 font-medium leading-relaxed">
                  Conditional logic allows you to <strong className="text-foreground/70">decouple Deployment from Release</strong>. Synchronize binary states or complex multi-variant payloads across your global user base.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 py-4">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-sky-500/70 flex items-center gap-2">
                      <Check size={14} /> Creation Sequence
                    </h4>
                    <ul className="space-y-3 text-[12px] text-muted-foreground/60 leading-relaxed font-medium">
                      <li>• Traverse to the <strong className="text-foreground/60">Signals</strong> laboratory.</li>
                      <li>• Initialize a new <strong className="text-foreground/60">Logic Component</strong>.</li>
                      <li>• Define a unique <strong className="text-foreground/60">Identifier Key</strong> (e.g. <code>beta-access</code>).</li>
                      <li>• Configure evaluation weights and traffic distribution.</li>
                    </ul>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-500/70 flex items-center gap-2">
                      <Terminal size={14} /> Evaluation Implementation
                    </h4>
                    <ul className="space-y-3 text-[12px] text-muted-foreground/60 leading-relaxed font-medium">
                      <li>• Access the <strong className="text-foreground/60">getFeature()</strong> telemetry method.</li>
                      <li>• Wrap target logic in a conditional evaluation block.</li>
                      <li>• Define fallback states for offline or CDN-pairing failures.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30">Binary Evaluation Pattern</p>
                <CodeBlock
                  id="js-flag"
                  code={`// 1. Evaluate logic-gate via CDN\nif (window.aspirarise.getFeature('experimental-nav')) {\n  // 2. Render modern interface components\n  document.body.classList.add('v2-active');\n}`}
                  explanation={[
                    "Initiates a zero-latency evaluation check.",
                    "Checks local SDK state-cache for the 'experimental-nav' key.",
                    "Conditional entry point for the new feature branch.",
                    "Action point: Applies the variant transformation to the rendered DOM.",
                    "Terminates the feature evaluation branch."
                  ]}
                />
              </div>
              <div className="h-px bg-border/30 w-full" />
            </section>

            {/* Section: Analytics */}
            <section id="analytics" className="space-y-8 scroll-mt-24">
              <div className="space-y-2">
                <h2 className="text-3xl font-black flex items-center gap-3">
                  <BarChart3 className="text-emerald-500" /> 3. Pure Analytics
                </h2>
                <p className="text-muted-foreground italic text-sm">Theory: Events are the "Digital Pulse" of your application. Every click, scroll, and purchase is a data point in your conversion funnel.</p>
              </div>

              <div className="space-y-6">
                <div className="p-8 bg-card border border-border rounded-[2.5rem] space-y-6">
                  <h3 className="text-lg font-bold">Instrumenting an Event (Step-by-Step)</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <ol className="space-y-3 text-xs text-muted-foreground list-decimal pl-4 leading-relaxed">
                        <li>Identify the <strong>User Action</strong> (e.g., "Signup Button Click").</li>
                        <li>Decide on a <strong>Name</strong> for the event (e.g., <code>onboarding_step_1</code>).</li>
                        <li>Decide if you need <strong>metadata</strong> (e.g., <code>{`{ plan: 'Pro' }`}</code>).</li>
                        <li>Insert the tracking snippet into your button handler.</li>
                      </ol>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-xl items-center flex justify-center border border-border">
                      <div className="flex flex-col gap-2">
                        <p className="text-[10px] font-black uppercase text-center text-muted-foreground">Analytics Flow</p>
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-accent">
                          Browser {"->"} Evaluation Engine {"->"} Heartbeat Dashboard
                        </div>
                      </div>
                    </div>
                  </div>
                  <CodeBlock
                    id="checkout"
                    code={`// Example: Submitting a form\nhandleSubmit() {\n  processForm();\n  window.aspirarise.trackEvent('form_submission_success');\n}`}
                    explanation={[
                      "Comment: Highlighting a successful user conversion.",
                      "Start of the button or form submission handler function.",
                      "Internal logic to process the actual user data first.",
                      "Sends a signal to our servers that the 'form_submission_success' event occurred.",
                      "Close the handler function."
                    ]}
                  />
                </div>
              </div>
            </section>

            {/* Section: A/B Testing */}
            <section id="ab-test" className="space-y-8 scroll-mt-24">
              <div className="space-y-2">
                <h2 className="text-3xl font-black flex items-center gap-3">
                  <Layers className="text-blue-500" /> 4. A/B Testing Workflow
                </h2>
                <p className="text-muted-foreground italic text-sm">Theory: Consistent Hashing ensures that a user stays in the same "Bucket" throughout their session, preventing UI flickering between variants.</p>
              </div>

              <div className="p-8 bg-card border border-border rounded-[2.5rem] space-y-6">
                <h3 className="text-lg font-bold">How to Run an Experiment</h3>
                <div className="grid gap-12 sm:grid-cols-3">
                  <div className="space-y-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-black">1</div>
                    <h4 className="font-bold text-sm">Define Variants</h4>
                    <p className="text-[10px] text-muted-foreground">In your dashboard, add <code>variant_a</code> and <code>variant_b</code> to your signal.</p>
                  </div>
                  <div className="space-y-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-black">2</div>
                    <h4 className="font-bold text-sm">Split Traffic</h4>
                    <p className="text-[10px] text-muted-foreground">Use the slider to set a 50/50 rollout. Each user will be assigned a permanent bucket.</p>
                  </div>
                  <div className="space-y-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-black">3</div>
                    <h4 className="font-bold text-sm">Declare Winner</h4>
                    <p className="text-[10px] text-muted-foreground">After tracking performance, set the winning variant to 100% to finish the test.</p>
                  </div>
                </div>
                <CodeBlock
                  id="ab-logic"
                  code={`const { variant } = window.aspirarise.getFeature('hero-cta');\n\nif (variant === 'variant_b') {\n  renderModernCTA();\n} else {\n  renderClassicCTA();\n}`}
                  explanation={[
                    "Calls the SDK and destructures the assigned 'variant' for this specific user.",
                    "Spacer line.",
                    "Checks if this specific user was bucketed into the newer 'variant_b'.",
                    "Executes the code for the new experiment version.",
                    "Fallback logic: If not in variant B, show the original version.",
                    "Executes the code for the original baseline version.",
                    "Close the A/B conditional block."
                  ]}
                />
              </div>
            </section>

            {/* Section: Frameworks */}
            <section id="frameworks" className="space-y-8 scroll-mt-24">
              <h2 className="text-3xl font-black flex items-center gap-3">
                <Code className="text-indigo-500" /> 5. Framework Guides
              </h2>
              <p className="text-muted-foreground text-sm">Our SDKs are designed to be "Drop-in Ready" for the modern web stack. Choose your weapon below.</p>

              <div className="flex gap-2 p-1 bg-muted rounded-2xl w-fit">
                {['vanilla', 'react', 'angular', 'vue'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${activeTab === tab ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-8 bg-card border border-border rounded-[2.5rem] shadow-sm">
                {activeTab === 'vanilla' && (
                  <div className="space-y-6">
                    <h3 className="font-bold text-xl">Vanilla JS / Universal</h3>
                    <p className="text-sm text-muted-foreground">The most robust way to ensure the SDK is ready before calling any methods.</p>
                    <CodeBlock
                      id="v-guide"
                      code={`window.addEventListener('aspirarise:ready', () => {\n  const isEnabled = window.aspirarise.getFeature('new-tab');\n  console.log('SDK Ready:', isEnabled);\n});`}
                      explanation={[
                        "Listens for the 'aspirarise:ready' event dispatched by our script loader.",
                        "Accesses the global 'aspirarise' object to evaluate 'new-tab'.",
                        "Logs the current state of the feature flag for debugging.",
                        "Close the event listener callback."
                      ]}
                    />
                  </div>
                )}
                {activeTab === 'react' && (
                  <div className="space-y-6">
                    <h3 className="font-bold text-xl">React Integration</h3>
                    <CodeBlock language="bash" id="r-install" code={`npm install @aspirarise/sdk-react`} />
                    <CodeBlock
                      id="r-guide"
                      code={`function App() {\n  const { enabled, variant } = useFlag('promo-banner');\n\n  return enabled ? <Banner type={variant} /> : null;\n}`}
                      explanation={[
                        "Declare your main application or component.",
                        "Reactive hook that auto-updates when the flag changes in the dashboard.",
                        "Empty line for readability.",
                        "Conditional rendering based on the 'enabled' state and variant data.",
                        "Close the component."
                      ]}
                    />
                  </div>
                )}
                {activeTab === 'angular' && (
                  <div className="space-y-6">
                    <h3 className="font-bold text-xl">Angular Service</h3>
                    <CodeBlock
                      id="a-guide"
                      code={`@Injectable({ providedIn: 'root' })\nexport class PulseService {\n  private sdk = new AspirariseSDK('KEY');\n\n  checkFlag(key: string) {\n    return this.sdk.getFeature(key);\n  }\n}`}
                      explanation={[
                        "Angular decorator to make this service globally available.",
                        "Define the service class that wraps our core SDK.",
                        "Initialize the SDK with your persistent Project Key.",
                        "Spacer line.",
                        "A helper method to evaluate flags within your components.",
                        "Proxies the call to the SDK's evaluation engine.",
                        "Close the method.",
                        "Close the class."
                      ]}
                    />
                  </div>
                )}
                {activeTab === 'vue' && (
                  <div className="space-y-6">
                    <h3 className="font-bold text-xl">Vue Composition API</h3>
                    <CodeBlock
                      id="vue-guide"
                      code={`export function usePulse() {\n  const isNewUI = ref(false);\n\n  onMounted(async () => {\n    isNewUI.value = await window.aspirarise.getFeature('v2-ui');\n  });\n\n  return { isNewUI };\n}`}
                      explanation={[
                        "A reusable Vue composable for cross-component feature logic.",
                        "A reactive reference to store the flag's current state.",
                        "Spacer line.",
                        "Lifecycle hook: Wait until the component is mounted.",
                        "Update the reactive ref with the latest flag value from the SDK.",
                        "Close the onMounted callback.",
                        "Spacer line.",
                        "Expose the state for use in the <template>.",
                        "Close the composable function."
                      ]}
                    />
                  </div>
                )}
              </div>
            </section>

            {/* Section: Example Library */}
            <section id="examples" className="space-y-8 scroll-mt-24">
              <h2 className="text-3xl font-black flex items-center gap-3">
                <PlayCircle className="text-orange-500" /> 6. Example Library
              </h2>
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="p-8 bg-card border border-border rounded-[2.5rem] space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-500">
                    <Target size={14} /> A/B Testing
                  </div>
                  <h4 className="text-xl font-bold">Ecommerce: Pricing Strategy</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Testing if focusing on 'Yearly Billing' converts better than the standard 'Monthly' view.</p>
                  <CodeBlock
                    id="ex-pricing"
                    code={`const { variant } = window.aspirarise.getFeature('pricing-focus');\n\nif (variant === 'yearly') {\n  renderYearlyPricing();\n} else {\n  renderMonthlyPricing();\n}`}
                    explanation={[
                      "Identify the variant assigned by the consistent hashing engine.",
                      "Spacer.",
                      "Logic for the experiment group (Variant B).",
                      "Function to render the yearly-first pricing table.",
                      "Logic for the control group (Baseline).",
                      "Function to render the standard monthly-first table.",
                      "Close block."
                    ]}
                  />
                </div>

                <div className="p-8 bg-card border border-border rounded-[2.5rem] space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-500">
                    <Layout size={14} /> Feature Release
                  </div>
                  <h4 className="text-xl font-bold">Onboarding: Progressive Reveal</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Unlocking complex steps only for power users or those in a specific rollout phase.</p>
                  <CodeBlock
                    id="ex-onboarding"
                    code={`if (window.aspirarise.getFeature('advanced-onboarding')) {\n  showAdvancedSteps();\n} else {\n  showSimpleFlow();\n}`}
                    explanation={[
                      "Gate checks if 'advanced-onboarding' is toggled ON in the dashboard.",
                      "Directly reveals the multi-step advanced interface.",
                      "Standard fallback logic.",
                      "Keep users on the legacy, simplified signup path.",
                      "Close block."
                    ]}
                  />
                </div>

                <div className="p-8 bg-card border border-border rounded-[2.5rem] space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-500">
                    <Zap size={14} /> Performance
                  </div>
                  <h4 className="text-xl font-bold">Asset Optimization</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Toggling between heavy high-res assets and optimized WebP formats to test LCP improvements.</p>
                  <CodeBlock
                    id="ex-perf"
                    code={`const format = window.aspirarise.getFeature('webp-enabled') ? 'webp' : 'jpg';\nupdateImageSource(format);`}
                    explanation={[
                      "Ternary check: Use 'webp' if the flag is active, otherwise stick to 'jpg'.",
                      "Update the DOM or state with the selected asset choice."
                    ]}
                  />
                </div>

                <div className="p-8 bg-card border border-border rounded-[2.5rem] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-500">
                    <AlertCircle size={14} /> Critical Fixes
                  </div>
                  <h4 className="text-xl font-bold">Emergency Kill Switch</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Instantly hiding a broken third-party integration without a single code deploy.</p>
                  <CodeBlock
                    id="ex-kill"
                    code={`if (window.aspirarise.getFeature('external-widget')) {\n  <ExternalWidget />\n}`}
                    explanation={[
                      "If the signal is ON, the widget renders normally.",
                      "The component to be protected.",
                      "If the signal is flipped to OFF in our dash, this entire block disappears instantly."
                    ]}
                  />
                </div>
              </div>
            </section>

            {/* Section: Navigation Guide (NEW) */}
            <section id="navigation" className="space-y-8 scroll-mt-24 border-t border-border pt-16">
              <h2 className="text-3xl font-black flex items-center gap-3">
                <MousePointer2 className="text-purple-500" /> 7. Dashboard Cheat Sheet
              </h2>

              <div className="p-10 bg-card border border-border rounded-[3rem] space-y-8 border-l-8 border-l-purple-500 shadow-xl">
                <div className="space-y-12">
                  <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-500/10 rounded-xl text-purple-500"><Zap size={20} /></div>
                        <h4 className="text-xl font-bold">Signal Dashboard</h4>
                      </div>
                      <ul className="space-y-3 text-sm text-muted-foreground list-disc pl-4 leading-relaxed">
                        <li><strong>Create Signal:</strong> Step 1 to starting any experiment.</li>
                        <li><strong>Status Switch:</strong> Instantly enable/disable a feature site-wide.</li>
                        <li><strong>Rollout Slider:</strong> Control exactly who sees your variants.</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-500"><BarChart3 size={20} /></div>
                        <h4 className="text-xl font-bold">Analytics Room</h4>
                      </div>
                      <ul className="space-y-3 text-sm text-muted-foreground list-disc pl-4 leading-relaxed">
                        <li><strong>Heartbeat Stream:</strong> Every click shown in real-time.</li>
                        <li><strong>Conversion Funnels:</strong> Measure success from click to purchase.</li>
                        <li><strong>Active Users:</strong> Live counter of everyone connected.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="p-6 bg-muted/30 rounded-3xl border border-border shadow-inner">
                    <h4 className="font-bold flex items-center gap-2 mb-4"><Shield size={18} className="text-sky-500" /> Security Check</h4>
                    <ol className="space-y-3 text-sm text-muted-foreground list-decimal pl-4">
                      <li>Navigate to <strong>Settings {"->"} Authorized Domains</strong>.</li>
                      <li>Add your domain (e.g. <code>localhost</code> or <code>mysite.com</code>).</li>
                      <li>Save. Without this, the SDK will block all requests for safety.</li>
                    </ol>
                  </div>
                </div>
              </div>
            </section>

            {/* Section: Analytics */}
            <section id="analytics" className="space-y-12 scroll-mt-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground/80 flex items-center gap-3">
                  <BarChart3 className="text-emerald-500/60" size={24} /> 5. Signal Telemetry
                </h2>
                <p className="text-base text-muted-foreground/60 font-medium leading-relaxed">
                  Every interaction is a node in your conversion graph. Capture <strong className="text-foreground/70">raw behavior signals</strong> with zero latency.
                </p>
              </div>

              <div className="space-y-6">
                 <CodeBlock
                  id="js-track"
                  code={`// Capture a specific conversion node\nwindow.aspirarise.track('button_click', {\n  plan: 'enterprise',\n  source: 'docs_modernization'\n});`}
                  explanation={[
                    "Dispatches a non-blocking JSON payload to the telemetry cluster.",
                    "Automatically enriches the signal with geographic and device metadata.",
                    "Queues signal if the client is currently in an offline state."
                  ]}
                />
                <div className="grid sm:grid-cols-3 gap-8 py-4">
                   <div className="space-y-1">
                     <p className="font-bold text-[12px]">Heartbeat Stream</p>
                     <p className="text-[11px] text-muted-foreground/50">Real-time event processing under 200ms.</p>
                   </div>
                   <div className="space-y-1">
                     <p className="font-bold text-[12px]">Cohort Isolation</p>
                     <p className="text-[11px] text-muted-foreground/50">Segment data by experiment variant automatically.</p>
                   </div>
                   <div className="space-y-1">
                     <p className="font-bold text-[12px]">Auto-Recovery</p>
                     <p className="text-[11px] text-muted-foreground/50">Durable local persistence for interrupted sessions.</p>
                   </div>
                </div>
              </div>
              <div className="h-px bg-border/30 w-full" />
            </section>

            {/* Section: A/B Testing */}
            <section id="ab-test" className="space-y-12 scroll-mt-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground/80 flex items-center gap-3">
                  <Layers className="text-violet-500/60" size={24} /> 6. Variant Control
                </h2>
                <p className="text-base text-muted-foreground/60 font-medium leading-relaxed">
                  Execute controlled experiments to optimize <strong className="text-foreground/70">UX efficiency and conversion density</strong>.
                </p>
              </div>

              <div className="space-y-6">
                 <CodeBlock
                  id="js-ab"
                  code={`// 1. Retrieve the variant assignment\nconst variant = window.aspirarise.getVariant('hero-test');\n\n// 2. Implementation branch\nif (variant === 'v2-modern') {\n  renderModernHero();\n} else {\n  renderClassicHero();\n}`}
                />
                <div className="bg-muted/10 border-l-4 border-violet-500/40 p-6 rounded-r-2xl space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-violet-500/70 flex items-center gap-2">
                    <Target size={14} /> Evaluation Logic
                  </h4>
                  <p className="text-[12px] text-muted-foreground/70 leading-relaxed font-medium">
                    Aspirarise uses a <strong className="text-foreground/60">deterministic hashing algorithm</strong> (Consistent Hashing). This ensures that a user remains in the same experiment cohort across different devices and sessions without requiring server-side state persistence.
                  </p>
                </div>
              </div>
              <div className="h-px bg-border/30 w-full" />
            </section>

            {/* Section: Frameworks */}
            <section id="frameworks" className="space-y-12 scroll-mt-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground/80 flex items-center gap-3">
                  <Code className="text-amber-500/60" size={24} /> 7. Environment Agnosticism
                </h2>
                <p className="text-base text-muted-foreground/60 font-medium leading-relaxed">
                  The SDK is designed to operate in any <strong className="text-foreground/70">ECMAScript-compliant environment</strong>. High-performance wrappers are available for modern reactivity layers.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 py-4">
                {[
                  { name: 'React', status: 'First-Class', desc: 'Hooks-first architecture for seamless state sync.' },
                  { name: 'Next.js', status: 'SSR Ready', desc: 'Edge-cached evaluations for zero-layout shift.' },
                  { name: 'Vue / Nuxt', status: 'Composable', desc: 'Native reactive properties for variant detection.' },
                  { name: 'Express', status: 'Node.js', desc: 'Server-side flag evaluation and targeting.' },
                ].map((item) => (
                  <div key={item.name} className="p-5 border border-border/20 rounded-2xl space-y-2 hover:bg-muted/5 transition-colors">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-amber-500/50">{item.status}</p>
                    <h5 className="font-bold text-sm">{item.name}</h5>
                    <p className="text-[10px] text-muted-foreground/60 leading-normal">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="h-px bg-border/30 w-full" />
            </section>

            {/* Section: Examples */}
            <section id="examples" className="space-y-12 scroll-mt-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground/80 flex items-center gap-3">
                  <PlayCircle className="text-rose-500/60" size={24} /> 8. Implementation Labs
                </h2>
                <p className="text-base text-muted-foreground/60 font-medium leading-relaxed">
                  Explore validated <strong className="text-foreground/70">design patterns</strong> and integration blueprints for common enterprise scenarios.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 py-4">
                <div className="space-y-3">
                  <h4 className="text-[12px] font-bold text-foreground/80">Canary Releases</h4>
                  <p className="text-[11px] text-muted-foreground/60 leading-relaxed font-medium">Safe rollout of high-risk infrastructure changes to a specific 1% of the user base with automated rollbacks.</p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-[12px] font-bold text-foreground/80">Personalization Engines</h4>
                  <p className="text-[11px] text-muted-foreground/60 leading-relaxed font-medium">Directing users to specific UX variants based on region, subscription tier, or custom behavior scoring.</p>
                </div>
              </div>
              <div className="h-px bg-border/30 w-full" />
            </section>

            {/* Section: Security */}
            <section id="security" className="space-y-12 scroll-mt-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground/80 flex items-center gap-3">
                  <Shield className="text-sky-500/60" size={24} /> 9. Security Protocol
                </h2>
                <p className="text-base text-muted-foreground/60 font-medium leading-relaxed">
                  Enterprise-grade <strong className="text-foreground/70">Zero-Trust infrastructure</strong> protecting your data integrity and user privacy.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 py-4">
                <div className="space-y-3">
                  <h4 className="text-[12px] font-bold text-foreground/80 flex items-center gap-2">
                    <Lock size={14} className="text-sky-500/60" /> Domain Guard
                  </h4>
                  <p className="text-[11px] text-muted-foreground/60 leading-relaxed font-medium">Origin-based whitelisting ensures that even if your Public Key is compromised, unauthorized domains cannot initiate evaluations.</p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-[12px] font-bold text-foreground/80 flex items-center gap-2">
                    <Shield size={14} className="text-emerald-500/60" /> Data Masking
                  </h4>
                  <p className="text-[11px] text-muted-foreground/60 leading-relaxed font-medium">Automatic sanitization of sensitive DOM fields ensures PII (Personally Identifiable Information) never leaves the browser environment.</p>
                </div>
              </div>
              <div className="h-px bg-border/30 w-full" />
            </section>

            {/* Section: Navigation */}
            <section id="navigation" className="space-y-12 scroll-mt-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-foreground/80 flex items-center gap-3">
                  <MousePointer2 className="text-slate-500/60" size={24} /> 10. Console Geometry
                </h2>
                <p className="text-base text-muted-foreground/60 font-medium leading-relaxed">
                  Manage your global logic state from the centralized <strong className="text-foreground/70">Aspirarise Console</strong>. Control rollouts with surgical precision.
                </p>
              </div>
              <div className="bg-muted/5 border border-border/20 p-8 rounded-3xl">
                 <p className="text-[12px] text-muted-foreground/70 leading-relaxed text-center font-medium italic">
                    Refer to the internal console documentation for details on environment workflows, project team management, and audit logging.
                 </p>
              </div>
            </section>

            <footer className="pt-32 flex flex-col items-center text-center gap-12 pb-24">
              <div className="h-0.5 w-12 bg-accent/20" />
              <div className="space-y-4">
                <h3 className="text-2xl font-bold tracking-tight italic">Engineered for the Fast Lane.</h3>
                <div className="flex flex-wrap justify-center gap-6">
                  {!userId && (
                    <Link to="/register" className="px-10 py-3.5 bg-foreground text-background rounded-xl font-bold text-[10px] uppercase tracking-widest hover:opacity-90 transition-all shadow-2xl shadow-foreground/10">
                      Create Project Instance
                    </Link>
                  )}
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="px-10 py-3.5 border border-border rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-muted/30 transition-all"
                  >
                    Return to Apex
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[9px] text-muted-foreground uppercase tracking-[0.4em] font-bold">© 2026 Aspirarise Pulse • Behavior Systems v4.0</p>
                <div className="flex justify-center gap-6 opacity-30">
                  <span className="text-[8px] font-bold uppercase tracking-widest">Privacy</span>
                  <span className="text-[8px] font-bold uppercase tracking-widest">SLA</span>
                  <span className="text-[8px] font-bold uppercase tracking-widest">Github</span>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Docs;
