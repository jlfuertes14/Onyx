"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, alpha } from "@/lib/theme/utils";
import { searchPexelsVideo } from "@/lib/pexels";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme?: DesignTheme; }

// Abstract SaaS Dashboard Graphic (replaces external GenerativePlaceholder)
const DashboardMockup = ({ primaryColor, c }: { primaryColor: string, c: any }) => {
  return (
    <div className="w-full h-full rounded-xl overflow-hidden flex flex-col relative" 
         style={{ backgroundColor: c.surface, border: `1px solid ${alpha(c.foreground, 0.1)}`, boxShadow: `0 25px 50px -12px ${alpha(primaryColor, 0.25)}` }}>
      {/* App Header */}
      <div className="h-10 border-b flex items-center px-4 gap-2" style={{ borderColor: alpha(c.foreground, 0.05), backgroundColor: alpha(c.foreground, 0.02) }}>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: alpha(c.foreground, 0.2) }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: alpha(c.foreground, 0.2) }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: alpha(c.foreground, 0.2) }} />
        </div>
        <div className="mx-auto w-1/3 h-4 rounded-md" style={{ backgroundColor: alpha(c.foreground, 0.05) }} />
      </div>
      {/* App Body Grid */}
      <div className="flex-1 p-4 grid grid-cols-12 gap-4 relative">
        <div className="col-span-3 space-y-3">
          <div className="h-6 w-full rounded" style={{ backgroundColor: alpha(c.foreground, 0.05) }} />
          <div className="h-4 w-3/4 rounded" style={{ backgroundColor: alpha(c.foreground, 0.05) }} />
          <div className="h-4 w-5/6 rounded" style={{ backgroundColor: alpha(c.foreground, 0.05) }} />
          <div className="h-4 w-2/3 rounded" style={{ backgroundColor: alpha(c.foreground, 0.05) }} />
        </div>
        <div className="col-span-9 flex flex-col gap-4">
          <div className="h-32 w-full rounded-lg relative overflow-hidden" style={{ backgroundImage: `linear-gradient(to bottom right, ${alpha(primaryColor, 0.2)}, transparent)` }}>
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `radial-gradient(circle at 50% 0%, ${primaryColor} 0%, transparent 70%)` }} />
             {/* Fake Chart Line */}
             <svg className="absolute bottom-0 w-full h-24" preserveAspectRatio="none" viewBox="0 0 100 100">
               <path d="M0 100 L 20 60 L 40 80 L 60 40 L 80 50 L 100 10" fill="none" stroke={primaryColor} strokeWidth="2" />
               <path d="M0 100 L 20 60 L 40 80 L 60 40 L 80 50 L 100 10 L 100 100 Z" fill={`url(#gradient)`} opacity="0.3" />
               <defs>
                 <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor={primaryColor} />
                   <stop offset="100%" stopColor="transparent" />
                 </linearGradient>
               </defs>
             </svg>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="h-20 rounded-lg border" style={{ backgroundColor: alpha(c.foreground, 0.05), borderColor: alpha(c.foreground, 0.05) }} />
            <div className="h-20 rounded-lg border" style={{ backgroundColor: alpha(c.foreground, 0.05), borderColor: alpha(c.foreground, 0.05) }} />
            <div className="h-20 rounded-lg border" style={{ backgroundColor: alpha(c.foreground, 0.05), borderColor: alpha(c.foreground, 0.05) }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default function SaaSTemplate({ theme: propTheme }: Props) {
  const theme = (propTheme || {
    name: "Synapse",
    colors: { 
      background: "#09090b",
      foreground: "#fafafa",
      primary: "#6366f1",
      accent: "#8b5cf6",
      surface: "#18181b",
      border: "#27272a"
    },
    typography: { headingFont: "Inter, sans-serif", bodyFont: "Inter, sans-serif" },
    aesthetics: { radius: "8px", shadow: "none" },
    motion: { easing: "cubic-bezier(0.16, 1, 0.3, 1)", duration: { standard: 600 } },
    content: {
      hero: { 
        badge: "Synapse 2.0 is now live", 
        headline: "The modern operating system for scale.", 
        subheadline: "Unify your workflows, automate your infrastructure, and ship faster with the platform built for elite engineering teams.", 
        cta1: "Start for free", 
        cta2: "Book a demo" 
      },
      logos: ["Acme Corp", "Quantum", "Echo", "Lumina", "Vertex", "Nova"],
      features: [
        { title: "Real-time Sync", desc: "Instantly propagate changes across your entire global infrastructure with zero latency.", size: "large" },
        { title: "Advanced Analytics", desc: "Deep insights into every metric.", size: "small" },
        { title: "Enterprise Security", desc: "SOC2 Type II certified by default.", size: "small" },
        { title: "Automated Workflows", desc: "Connect your favorite tools and trigger complex pipelines with a single click. No code required.", size: "large" }
      ],
      pricing: [
        { name: "Hobby", price: "$0", period: "/mo", desc: "Perfect for side projects and indie hackers.", features: ["Up to 3 projects", "Basic Analytics", "Community Support"], cta: "Start Free", highlighted: false },
        { name: "Pro", price: "$49", period: "/mo", desc: "For professional teams scaling their product.", features: ["Unlimited projects", "Advanced Analytics", "Priority Support", "Custom Domains"], cta: "Upgrade to Pro", highlighted: true },
        { name: "Enterprise", price: "Custom", period: "", desc: "Dedicated infrastructure for large organizations.", features: ["Custom SLAs", "Dedicated Success Manager", "SSO & SAML", "On-premise options"], cta: "Contact Sales", highlighted: false }
      ],
      contact: { headline: "Ready to accelerate your velocity?", subheadline: "Join thousands of teams already building the future on Synapse.", cta: "Get started for free" }
    }
  }) as any;

  const c = theme.colors;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;
  const ease = parseEasing(theme.motion.easing);
  
  const [billingAnnual, setBillingAnnual] = useState(true);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    async function fetchVideo() {
      const url = await searchPexelsVideo(theme.content.hero.keyword || "technology abstract", 1, 0);
      setVideoUrl(url);
    }
    fetchVideo();
  }, [theme.content.hero.keyword]);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yMockup = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacityMockup = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  const { scrollYProgress: pricingScroll } = useScroll({ target: pricingRef, offset: ["start end", "end start"] });
  
  useMotionValueEvent(pricingScroll, "change", (latest) => {
    if (latest > 0.3) {
      setBillingAnnual(true);
    } else {
      setBillingAnnual(false);
    }
  });

  const textReveal = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen overflow-hidden" style={{ backgroundColor: c.background, color: c.foreground, fontFamily: bf }}>
      
      {/* ── NAV — Glassmorphic ────────────────────────────────────────── */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease }}
        className="fixed top-0 left-0 w-full z-50 border-b"
        style={{ backgroundColor: alpha(c.background, 0.7), backdropFilter: "blur(12px)", borderColor: alpha(c.border, 0.5) }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-6 h-6 rounded flex items-center justify-center" style={{ backgroundImage: `linear-gradient(to top right, ${c.primary}, ${c.accent})` }}>
               <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white"><path d="M12 2L2 22h20L12 2z" fill="currentColor"/></svg>
            </div>
            <span className="font-bold tracking-tight text-sm" style={{ fontFamily: hf }}>{theme.name}</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {Object.keys(theme.pages || {}).length > 0 ? (
              Object.keys(theme.pages || {}).map((item) => (
                <span key={item} className="cursor-pointer hover:text-white transition-colors" style={{ color: alpha(c.foreground, 0.6) }}>{item}</span>
              ))
            ) : (
              ["Product", "Solutions", "Customers", "Pricing"].map((item) => (
                <span key={item} className="cursor-pointer hover:text-white transition-colors" style={{ color: alpha(c.foreground, 0.6) }}>{item}</span>
              ))
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <span className="hidden md:block text-sm font-medium hover:text-white cursor-pointer transition-colors" style={{ color: alpha(c.foreground, 0.6) }}>Log in</span>
            <button className="h-9 px-4 text-sm font-medium rounded-md transition-all active:scale-95 shadow-lg"
                    style={{ backgroundColor: c.foreground, color: c.background, boxShadow: `0 4px 12px ${alpha(c.primary, 0.2)}` }}>
              Sign up
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── HERO — Cinematic High Conversion ──────────────────────────── */}
      <section ref={heroRef} className="relative pt-32 md:pt-48 pb-20 px-6 flex flex-col items-center text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-30 pointer-events-none blur-[100px]" 
             style={{ background: `radial-gradient(ellipse at top, ${c.primary}, transparent 70%)` }} />
        
        {videoUrl && (
          <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
            <video autoPlay loop muted playsInline className="w-full h-full object-cover">
              <source src={videoUrl} type="video/mp4" />
            </video>
            <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${c.background} 0%, transparent 50%, ${c.background} 100%)` }} />
          </div>
        )}
        
        <motion.div 
          initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.a variants={textReveal} transition={{ duration: 0.6, ease: "easeOut" }} href="#" 
             className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border mb-8 cursor-pointer hover:bg-white/5 transition-colors"
             style={{ borderColor: alpha(c.primary, 0.3), backgroundColor: alpha(c.primary, 0.1), color: c.primary }}>
            <span className="flex h-2 w-2 rounded-full bg-current relative">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
            </span>
            {theme.content.hero.badge} <span className="ml-1" style={{ color: alpha(c.foreground, 0.4) }}>Read the changelog →</span>
          </motion.a>

          <motion.h1 variants={textReveal} transition={{ duration: 0.8, ease }}
                     className="text-5xl md:text-7xl font-bold tracking-tight mb-6" style={{ fontFamily: hf }}>
            {theme.content.hero.headline}
          </motion.h1>

          <motion.p variants={textReveal} transition={{ duration: 0.8, ease }}
                    className="text-lg md:text-xl max-w-2xl mb-10 leading-relaxed" style={{ color: alpha(c.foreground, 0.6) }}>
            {theme.content.hero.subheadline}
          </motion.p>

          <motion.div variants={textReveal} transition={{ duration: 0.8, ease }}
                      className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button className="w-full sm:w-auto h-12 px-8 text-sm font-semibold rounded-lg transition-all hover:opacity-90 active:scale-95 flex items-center justify-center gap-2"
                    style={{ backgroundColor: c.foreground, color: c.background }}>
              {theme.content.hero.cta1}
            </button>
            <button className="w-full sm:w-auto h-12 px-8 text-sm font-semibold rounded-lg border transition-all hover:bg-white/5 active:scale-95 flex items-center justify-center gap-2"
                    style={{ borderColor: alpha(c.border, 0.5), color: c.foreground }}>
              {theme.content.hero.cta2}
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          style={{ y: yMockup, opacity: opacityMockup }}
          initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, delay: 0.4, ease }}
          className="mt-20 w-full max-w-5xl aspect-[16/9] relative z-20"
        >
          <DashboardMockup primaryColor={c.primary} c={c} />
        </motion.div>
      </section>

      {/* ── SOCIAL PROOF LOGOS ─────────────────────────────────────────── */}
      <section className="py-12 border-y relative overflow-hidden" style={{ borderColor: alpha(c.border, 0.5), backgroundColor: alpha(c.surface, 0.3) }}>
        <p className="text-center text-xs font-medium uppercase tracking-widest mb-8" style={{ color: alpha(c.foreground, 0.4) }}>Trusted by innovative teams worldwide</p>
        <div className="flex overflow-hidden relative w-full">
           <div className="absolute left-0 top-0 bottom-0 w-32 z-10" style={{ backgroundImage: `linear-gradient(to right, ${c.background}, transparent)` }} />
           <div className="absolute right-0 top-0 bottom-0 w-32 z-10" style={{ backgroundImage: `linear-gradient(to left, ${c.background}, transparent)` }} />
           
           <motion.div 
             animate={{ x: ["0%", "-50%"] }} 
             transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
             className="flex items-center gap-16 md:gap-32 px-8 whitespace-nowrap min-w-max opacity-50"
           >
             {[...(theme.content.logos || []), ...(theme.content.logos || []), ...(theme.content.logos || [])].map((logo: string, i: number) => (
               <span key={i} className="text-xl font-bold tracking-tight" style={{ fontFamily: hf }}>{logo}</span>
             ))}
           </motion.div>
        </div>
      </section>

      {/* ── FEATURES BENTO GRID ───────────────────────────────────────── */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6" style={{ fontFamily: hf }}>Everything you need to scale</h2>
          <p className="text-lg" style={{ color: alpha(c.foreground, 0.6) }}>We've sweat the details so you don't have to. A complete toolkit designed for modern product teams.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {theme.content.features.map((feature: any, i: number) => {
            const isLarge = feature.size === "large";
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative group rounded-2xl overflow-hidden border p-8 flex flex-col justify-end ${isLarge ? 'md:col-span-2 min-h-[350px]' : 'col-span-1 min-h-[250px]'}`}
                style={{ backgroundColor: alpha(c.surface, 0.4), borderColor: alpha(c.border, 0.5) }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
                     style={{ backgroundImage: `linear-gradient(to bottom right, ${alpha(c.primary, 0.05)}, transparent)` }} />
                
                {isLarge ? (
                  <div className="absolute top-8 right-8 w-1/2 h-3/4 border rounded-xl overflow-hidden backdrop-blur shadow-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" style={{ borderColor: alpha(c.border, 0.5) }}>
                     <GenerativePlaceholder colors={c} variant="landscape" keyword={feature.title} />
                  </div>
                ) : (
                  <div className="absolute top-8 right-8 w-24 h-24 rounded-lg overflow-hidden border opacity-40 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" style={{ borderColor: alpha(c.border, 0.5) }}>
                     <GenerativePlaceholder colors={c} variant="abstract" keyword={feature.title} />
                  </div>
                )}

                <div className="relative z-10 max-w-sm mt-auto">
                  <h3 className="text-xl font-bold mb-3" style={{ fontFamily: hf }}>{feature.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: alpha(c.foreground, 0.6) }}>{feature.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ── PRICING ─────────────────────────────────────────────────────── */}
      <section ref={pricingRef} className="py-32 px-6" style={{ background: `linear-gradient(to bottom, transparent, ${alpha(c.surface, 0.3)})` }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6" style={{ fontFamily: hf }}>Simple, transparent pricing</h2>
            <p className="text-lg mb-8" style={{ color: alpha(c.foreground, 0.6) }}>Start for free, scale when you need to.</p>
            
            <div className="inline-flex items-center gap-3 p-1 rounded-lg border" style={{ backgroundColor: alpha(c.foreground, 0.05), borderColor: alpha(c.border, 0.5) }}>
              <button 
                onClick={() => setBillingAnnual(false)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${!billingAnnual ? 'text-white shadow-sm' : 'hover:text-white'}`}
                style={{ backgroundColor: !billingAnnual ? alpha(c.foreground, 0.1) : 'transparent', color: !billingAnnual ? c.foreground : alpha(c.foreground, 0.5) }}
              >
                Monthly
              </button>
              <button 
                onClick={() => setBillingAnnual(true)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${billingAnnual ? 'text-white shadow-sm' : 'hover:text-white'}`}
                style={{ backgroundColor: billingAnnual ? alpha(c.foreground, 0.1) : 'transparent', color: billingAnnual ? c.foreground : alpha(c.foreground, 0.5) }}
              >
                Annually <span className="ml-1 text-[10px] font-bold bg-emerald-400/10 px-1.5 py-0.5 rounded" style={{ color: "#34d399" }}>SAVE 20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {theme.content.pricing.map((plan: any, i: number) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative p-8 rounded-2xl flex flex-col h-full border ${plan.highlighted ? 'shadow-2xl' : ''}`}
                style={{ 
                  backgroundColor: plan.highlighted ? alpha(c.surface, 0.8) : alpha(c.surface, 0.2), 
                  borderColor: plan.highlighted ? alpha(c.primary, 0.5) : alpha(c.border, 0.5),
                  boxShadow: plan.highlighted ? `0 0 40px -10px ${alpha(c.primary, 0.2)}` : 'none'
                }}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg" style={{ backgroundColor: c.primary }}>
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-xl font-medium mb-2">{plan.name}</h3>
                <p className="text-sm mb-6 h-10" style={{ color: alpha(c.foreground, 0.5) }}>{plan.desc}</p>
                
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight" style={{ fontFamily: hf }}>
                     {plan.price === 'Custom' ? 'Custom' : billingAnnual && plan.price !== '$0' ? `$${parseInt(plan.price.replace('$','')) * 0.8}` : plan.price}
                  </span>
                  {plan.period && <span className="text-sm" style={{ color: alpha(c.foreground, 0.5) }}>{plan.period}</span>}
                </div>

                <button className="w-full h-11 rounded-lg text-sm font-semibold transition-all hover:opacity-90 mb-8"
                        style={{ 
                          backgroundColor: plan.highlighted ? c.primary : c.foreground, 
                          color: plan.highlighted ? '#fff' : c.background 
                        }}>
                  {plan.cta}
                </button>

                <ul className="space-y-4 flex-1">
                  {plan.features.map((feat: string, j: number) => (
                    <li key={j} className="flex items-start gap-3 text-sm" style={{ color: alpha(c.foreground, 0.7) }}>
                      <svg className="w-5 h-5 shrink-0" style={{ color: plan.highlighted ? c.primary : c.foreground }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {feat}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HIGH CONVERSION CTA ───────────────────────────────────────── */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto relative rounded-3xl overflow-hidden border p-12 md:p-20 text-center"
             style={{ borderColor: alpha(c.border, 0.5), backgroundColor: alpha(c.surface, 0.4) }}>
          
          <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-screen" 
               style={{ background: `radial-gradient(circle at 50% 100%, ${c.primary}, transparent 60%)` }} />
          
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6" style={{ fontFamily: hf }}>
              {theme.content.contact.headline}
            </h2>
            <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: alpha(c.foreground, 0.6) }}>
              {theme.content.contact.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto h-12 px-8 text-sm font-semibold rounded-lg transition-all hover:opacity-90 shadow-lg"
                      style={{ backgroundColor: c.foreground, color: c.background, boxShadow: `0 4px 12px ${alpha(c.primary, 0.25)}` }}>
                {theme.content.contact.cta}
              </button>
              <button className="w-full sm:w-auto h-12 px-8 text-sm font-semibold rounded-lg border transition-all hover:bg-white/5"
                      style={{ borderColor: alpha(c.border, 0.5), color: c.foreground }}>
                Talk to Sales
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer className="border-t py-12 px-6" style={{ borderColor: alpha(c.border, 0.3) }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
               <div className="w-5 h-5 rounded flex items-center justify-center" style={{ backgroundImage: `linear-gradient(to top right, ${c.primary}, ${c.accent})` }}>
                 <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 text-white"><path d="M12 2L2 22h20L12 2z" fill="currentColor"/></svg>
              </div>
              <span className="font-bold tracking-tight text-sm" style={{ fontFamily: hf }}>{theme.name}</span>
            </div>
            <p className="text-sm max-w-xs" style={{ color: alpha(c.foreground, 0.4) }}>Designed for builders. The ultimate platform to deploy, scale, and secure your infrastructure.</p>
          </div>
          
          {[
            { title: "Product", links: ["Features", "Integrations", "Pricing", "Changelog", "Docs"] },
            { title: "Company", links: ["About Us", "Careers", "Blog", "Contact", "Partners"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"] }
          ].map((col, i) => (
            <div key={i} className="col-span-1">
              <h4 className="font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-white transition-colors" style={{ color: alpha(c.foreground, 0.5) }}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: alpha(c.border, 0.3) }}>
          <p className="text-sm" style={{ color: alpha(c.foreground, 0.4) }}>© 2026 {theme.name} Inc. All rights reserved.</p>
          <div className="flex gap-4">
            {["Twitter", "GitHub", "Discord"].map(social => (
              <a key={social} href="#" className="text-sm hover:text-white transition-colors" style={{ color: alpha(c.foreground, 0.4) }}>{social}</a>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
}
