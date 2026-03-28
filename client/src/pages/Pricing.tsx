import React, { useState } from 'react';
import { Check, Shield, Rocket, Globe, Sparkles, Loader2, X } from 'lucide-react';
import { DataService } from '../services/dataService';
import Tooltip from '../components/Tooltip';

const Pricing: React.FC = () => {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const tiers = [
    {
      name: 'Starter',
      id: 'Free',
      price: '0',
      description: 'Ideal for small projects and initial testing phases.',
      features: [
        'Up to 3 Active Projects',
        '1000 Event Credits/mo',
        'Basic A/B Testing Engine',
        '7-day Data Retention',
        'Standard Export (CSV)',
        'Community Support',
        'Single User Seat'
      ],
      cta: 'Current Plan',
      mostPopular: false,
    },
    {
      name: 'Professional',
      id: 'Pro',
      price: '49',
      description: 'Advanced optimization tools for scaling startups.',
      features: [
        'Unlimited Projects',
        '50k Event Credits/mo',
        'Advanced AI Optimization',
        '90-day Data Retention',
        'API Access & Webhooks (5)',
        'Priority Email Support',
        '5 User Seats included',
        'Advanced Targeting Rules',
        'Custom Success Metrics'
      ],
      cta: 'Upgrade to Pro',
      mostPopular: true,
    },
    {
      name: 'Enterprise',
      id: 'Enterprise',
      price: '299',
      description: 'High-performance solutions for large organizations.',
      features: [
        'Custom Event Quotas',
        'Unlimited Data Retention',
        'Dedicated Support Manager',
        'SSO & SAML Integration',
        '99.99% Uptime SLA',
        'White-labeled Reporting',
        'Audit Logs & Permissions',
        'Custom Webhooks (Unlim.)',
        'On-premise Deployment'
      ],
      cta: 'Contact Sales',
      mostPopular: false,
    }
  ];

  const comparisons = [
    { feature: 'Search/Filterable Experiments', starter: true, pro: true, enterprise: true },
    { feature: 'Active Projects', starter: '3 Projects', pro: 'Unlimited', enterprise: 'Unlimited' },
    { feature: 'Data Retention', starter: '7 Days', pro: 'Unlimited', enterprise: 'Unlimited' },
    { feature: 'AI Optimization Engine', starter: 'Basic', pro: 'Advanced', enterprise: 'Custom Models' },
    { feature: 'Heatmaps & Session Replays', starter: false, pro: true, enterprise: true },
    { feature: 'A/B Test Variants', starter: '2 per Flag', pro: 'Unlimited', enterprise: 'Unlimited' },
    { feature: 'API Access', starter: false, pro: 'Standard', enterprise: 'Enterprise Gated' },
    { feature: 'Custom Webhooks', starter: false, pro: false, enterprise: true },
    { feature: 'SSO & Advanced Security', starter: false, pro: false, enterprise: true },
    { feature: 'Support SLA', starter: 'Best Effort', pro: '12 Hours', enterprise: '< 1 Hour' },
    { feature: 'White-labeling', starter: false, pro: false, enterprise: true },
  ];

  const handleUpgrade = async (tier: any) => {
    if (tier.id === 'Free') return;
    if (tier.id === 'Enterprise') {
      window.open('/contact', '_blank');
      return;
    }
    
    setLoadingPlan(tier.id);
    try {
      const { data: order } = await DataService.createOrder({ amount: tier.price * 80 });
      
      const options = {
        key: 'rzp_test_placeholder',
        amount: order.amount,
        currency: order.currency,
        name: "Aspirarise Pulse",
        description: `${tier.name} Plan Subscription`,
        image: "https://example.com/logo.png",
        order_id: order.id,
        handler: async function (response: any) {
          try {
            await DataService.verifyPayment({
              ...response,
              planType: tier.id
            });
            alert("Success! Your plan has been upgraded.");
            const updatedUser = { ...user, plan: tier.id, subscriptionStatus: 'active' };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            window.location.reload();
          } catch (err) {
            alert("Verification Failed. Please contact support.");
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#f59e0b",
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Upgrade failed:', error);
      alert('Failed to initialize payment');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-24 pb-32 animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="text-center space-y-6 max-w-4xl mx-auto pt-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest rounded-lg">
          <Shield size={12} /> Enterprise Grade Reliability
        </div>
        <h1 className="text-5xl font-bold tracking-tight leading-tight text-foreground">
          Scale your optimizations<br />at any <span className="text-accent underline decoration-4 underline-offset-8">velocity.</span>
        </h1>
        <p className="text-muted-foreground/60 text-lg leading-relaxed max-w-2xl mx-auto font-medium">
          Straightforward tiers designed for high-growth engineering teams. No hidden fees, no complex quotas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
        {tiers.map((tier) => (
          <div 
            key={tier.id} 
            className={`relative p-10 rounded-[2.5rem] border transition-all flex flex-col group ${
              tier.mostPopular 
                ? 'border-accent bg-card shadow-2xl shadow-accent/10' 
                : 'border-border bg-card/50 hover:bg-card hover:border-border/80 shadow-sm'
            }`}
          >
            {tier.mostPopular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-accent text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg shadow-accent/20">
                Optimized Choice
              </div>
            )}
            
            <div className="mb-10">
              <h3 className="text-lg font-bold text-muted-foreground uppercase tracking-widest mb-4">{tier.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-semibold text-muted-foreground/40">$</span>
                <span className="text-5xl font-bold tracking-tighter text-foreground">{tier.price}</span>
                <span className="text-muted-foreground/40 text-sm font-bold uppercase tracking-widest ml-1">/ Month</span>
              </div>
              <p className="text-sm text-muted-foreground/60 mt-6 font-medium leading-relaxed">{tier.description}</p>
            </div>

            <div className="space-y-4 flex-1 mb-10">
              {tier.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 group/item">
                  <div className={`mt-1 shrink-0 ${tier.mostPopular ? 'text-accent' : 'text-muted-foreground/40'}`}>
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-sm font-medium text-foreground/70 group-hover/item:text-foreground transition-colors">{feature}</span>
                </div>
              ))}
            </div>

            <Tooltip text={user.plan === tier.id ? "Current Active Protocol" : `Switch to ${tier.name} Tier`} position="top">
              <button
                onClick={() => handleUpgrade(tier)}
                disabled={user.plan === tier.id || (user.plan === 'Pro' && tier.id === 'Free') || loadingPlan !== null}
                className={`w-full py-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all ${
                  user.plan === tier.id 
                  ? 'bg-muted/50 text-muted-foreground/40 cursor-default border border-border' 
                  : tier.mostPopular 
                    ? 'bg-accent text-white hover:bg-accent/90 shadow-xl shadow-accent/20' 
                    : 'bg-foreground text-background hover:bg-foreground/90'
                }`}
              >
                {loadingPlan === tier.id ? <Loader2 className="animate-spin mx-auto" size={16} /> : (user.plan === tier.id ? 'Current Protocol' : tier.cta)}
              </button>
            </Tooltip>
          </div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto space-y-12 px-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Technical Matrix</h2>
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 text-center">In-depth cluster capability audit</p>
        </div>
        
        <div className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-2xl shadow-foreground/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/10 border-b border-border">
                <th className="px-10 py-8 font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Core Capabilities</th>
                <th className="px-10 py-8 font-bold text-[10px] uppercase tracking-[0.2em] text-center text-muted-foreground/60">Starter</th>
                <th className="px-10 py-8 font-bold text-[10px] uppercase tracking-[0.2em] text-center text-accent">Professional</th>
                <th className="px-10 py-8 font-bold text-[10px] uppercase tracking-[0.2em] text-center text-muted-foreground/60">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {comparisons.map((c, i) => (
                <tr key={i} className="group hover:bg-muted/5 transition-all">
                  <td className="px-10 py-6 font-bold text-foreground/70 group-hover:text-foreground text-sm">{c.feature}</td>
                  <td className="px-10 py-6 text-center">
                    {typeof c.starter === 'boolean' ? (
                      c.starter ? <Check className="mx-auto text-emerald-500/60" size={16} strokeWidth={3} /> : <X className="mx-auto text-muted-foreground/20" size={16} />
                    ) : (
                      <span className="text-muted-foreground/60 text-[10px] font-bold uppercase tracking-widest">{c.starter}</span>
                    )}
                  </td>
                  <td className="px-10 py-6 text-center">
                    {typeof c.pro === 'boolean' ? (
                      c.pro ? <Check className="mx-auto text-accent" size={20} strokeWidth={3} /> : <X className="mx-auto text-muted-foreground/20" size={18} />
                    ) : (
                      <span className="text-accent font-bold text-[11px] uppercase tracking-widest">{c.pro}</span>
                    )}
                  </td>
                  <td className="px-10 py-6 text-center">
                    {typeof c.enterprise === 'boolean' ? (
                      c.enterprise ? <Check className="mx-auto text-foreground/80" size={16} strokeWidth={3} /> : <X className="mx-auto text-muted-foreground/20" size={16} />
                    ) : (
                      <span className="text-foreground/80 font-bold text-[10px] uppercase tracking-widest">{c.enterprise}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8">
        <div className="p-10 bg-muted/20 border border-border/50 rounded-[3rem] flex flex-col md:flex-row items-center gap-10">
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shrink-0 shadow-lg shadow-accent/5">
            <Shield size={32} />
          </div>
          <div className="flex-1 text-center md:text-left space-y-2">
            <h3 className="text-xl font-bold text-foreground">Secured Financial Gateway</h3>
            <p className="text-sm text-muted-foreground/60 max-w-2xl font-medium leading-relaxed">
              Precision billing operations via Razorpay Secure. No sensitive financial telemetry is processed or stored on our nodes.
              Enterprise-grade encryption and regional compliance standards are strictly enforced.
            </p>
          </div>
          <div className="flex gap-6 opacity-30">
            <Globe size={24} />
            <Rocket size={24} />
            <Sparkles size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
