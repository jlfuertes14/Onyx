"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

// ─── MOCKED TYPES & UTILS (Ensures single-file runtime) ──────────────
interface DesignTheme {
  name: string;
  colors: { background: string; foreground: string; primary: string; accent: string; surface: string; border: string; };
  typography: { headingFont: string; bodyFont: string; };
  content: any;
}

// Helper to convert hex to rgba
const alpha = (hex: string, opacity: number) => {
  const hexCode = hex.replace('#', '');
  const r = parseInt(hexCode.substring(0, 2), 16);
  const g = parseInt(hexCode.substring(2, 4), 16);
  const b = parseInt(hexCode.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

// Abstract Network/Node Graphic (Represents Manpower & Financial Structuring)
const NetworkGraphic = ({ color }: { color: string }) => {
  return (
    <div className="w-full h-full relative overflow-hidden flex items-center justify-center bg-[#050505]">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <motion.g 
          animate={{ rotate: 360 }} 
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50% 50%" }}
        >
          {/* Connecting Lines */}
          <path d="M 20 30 L 50 10 L 80 40 L 60 80 L 30 70 Z" fill="none" stroke={alpha(color, 0.2)} strokeWidth="0.5" />
          <path d="M 50 10 L 60 80" fill="none" stroke={alpha(color, 0.15)} strokeWidth="0.5" />
          <path d="M 20 30 L 80 40" fill="none" stroke={alpha(color, 0.15)} strokeWidth="0.5" />
          
          {/* Nodes */}
          <circle cx="20" cy="30" r="1.5" fill={color} />
          <circle cx="50" cy="10" r="2.5" fill={color} />
          <circle cx="80" cy="40" r="1.5" fill={color} />
          <circle cx="60" cy="80" r="3" fill={color} />
          <circle cx="30" cy="70" r="2" fill={color} />
          
          {/* Pulse Rings */}
          <circle cx="50" cy="10" r="8" fill="none" stroke={color} strokeWidth="0.2" strokeDasharray="1 2" />
          <circle cx="60" cy="80" r="12" fill="none" stroke={color} strokeWidth="0.2" strokeDasharray="1 2" />
        </motion.g>
      </svg>
      {/* Overlay noise */}
      <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}></div>
    </div>
  );
};

// ─── MAIN COMPONENT ──────────────────────────────────────────────────
export default function KineticAgencyTemplate({ theme: propTheme }: { theme?: DesignTheme }) {
  // Kinetic Monolith Theme (Obsidian, Acid Yellow, Chrome)
  const theme = (propTheme || {
    name: "KINETIC & CO",
    colors: { 
      background: "#050505", // Obsidian Black
      foreground: "#F3F4F6", // Chrome White
      primary: "#DFFF00",    // Acid Yellow
      accent: "#FF3366",     // Neon Coral (secondary accent)
      surface: "#111111",    // Dark Gray
      border: "#222222"      // Deep structural gray
    },
    typography: { 
      headingFont: "'Helvetica Neue', 'Arial', sans-serif", // Ultra-geometric
      bodyFont: "'Inter', sans-serif" 
    },
    content: {
      hero: { 
        badge: "GLOBAL ADVISORY", 
        headline: "STRUCTURAL",
        headline_2: "DOMINANCE",
        subheadline: "Deploying elite manpower and aggressive financial restructuring for entities operating at the bleeding edge of the global market.", 
        cta1: "ENGAGE STRIKE TEAM", 
        cta2: "MARKET INTELLIGENCE" 
      },
      metrics: [
        { value: "$12.4B", label: "Capital Restructured" },
        { value: "480", label: "C-Suite Placements" },
        { value: "36", label: "Global Nodes" }
      ],
      services: [
        { id: "01", title: "EXECUTIVE MANPOWER", desc: "We don't recruit; we extract and deploy. Securing top 0.1% talent for mission-critical turnarounds and aggressive scaling operations." },
        { id: "02", title: "CAPITAL RESTRUCTURING", desc: "Ruthless efficiency mapping. We disassemble bloated financial architectures and rebuild them for maximum velocity and yield." },
        { id: "03", title: "DIGITAL TRANSFORMATION", desc: "Automating the archaic. Replacing legacy human bottlenecks with scalable, high-frequency algorithmic systems." },
        { id: "04", title: "CRISIS MITIGATION", desc: "Deploying specialized strike teams to neutralize market volatility, regulatory threats, and operational hemorrhaging." }
      ],
      caseStudies: [
        { client: "AURA LOGISTICS", sector: "Supply Chain", result: "+400% Output", desc: "Automated routing algorithms integrated with a total C-suite overhaul." },
        { client: "NEXUS CAPITAL", sector: "Hedge Fund", result: "$2.1B Saved", desc: "Algorithmic risk assessment protocol combined with aggressive workforce optimization." },
        { client: "OMNI HEALTH", sector: "Bio-Tech", result: "IPO Ready", desc: "Pre-market structural compliance and elite R&D personnel acquisition." }
      ],
      manifesto: "WE DO NOT ADVISE. WE EXECUTE. IN A MARKET OF ENDLESS NOISE, WE DELIVER PURE, UNCOMPROMISING SIGNAL.",
      contact: { 
        headline: "INITIATE PROTOCOL", 
        subheadline: "Direct comms. No intermediaries. State your objective.", 
        cta: "TRANSMIT" 
      }
    }
  }) as any;

  const c = theme.colors;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;

  // Kinetic Scroll Effects
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start start", "end end"] });
  
  // Hero Text Parallax (Moving in opposite directions)
  const heroX1 = useTransform(scrollYProgress, [0, 0.2], ["0%", "-20%"]);
  const heroX2 = useTransform(scrollYProgress, [0, 0.2], ["-10%", "10%"]);
  
  // Custom Accordion State for Services
  const [activeSvc, setActiveSvc] = useState<number>(0);

  // Reusable animations
  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
  };

  return (
    <div ref={scrollRef} className="min-h-screen selection:bg-[#DFFF00] selection:text-black overflow-hidden" style={{ backgroundColor: c.background, color: c.foreground, fontFamily: bf }}>
      
      {/* ── NAV — Utilitarian, Full Width ──────────────────────────────── */}
      <nav className="fixed top-0 w-full z-50 border-b mix-blend-difference" style={{ borderColor: alpha(c.foreground, 0.2) }}>
        <div className="flex justify-between items-stretch h-16 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
          <div className="flex items-center px-6 md:px-10 border-r" style={{ borderColor: alpha(c.foreground, 0.2), backgroundColor: c.foreground, color: c.background }}>
            {theme.name}
          </div>
          <div className="hidden md:flex flex-1 items-center justify-end px-10 gap-10">
            {["Operations", "Case Files", "Intelligence", "Nodes"].map(item => (
              <span key={item} className="cursor-pointer hover:text-[#DFFF00] transition-colors">{item}</span>
            ))}
          </div>
          <div className="flex items-center px-6 md:px-10 border-l cursor-pointer hover:bg-[#DFFF00] hover:text-black transition-colors" style={{ borderColor: alpha(c.foreground, 0.2) }}>
            CLIENT PORTAL
          </div>
        </div>
      </nav>

      {/* ── HERO — Kinetic Typography ──────────────────────────────────── */}
      <section className="relative pt-32 pb-20 md:py-40 border-b flex flex-col justify-center min-h-screen" style={{ borderColor: c.border }}>
        {/* Cinematic Background Image */}
        <div className="absolute inset-0 w-full h-full opacity-30 pointer-events-none z-0">
          <GenerativePlaceholder 
            variant="hero" 
            colors={c} 
            keyword={theme.content?.imageKeywords?.hero || "cinematic dark architecture"} 
            className="w-full h-full object-cover filter grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-80" />
        </div>

        <div className="px-6 md:px-10 flex flex-col items-start w-full relative z-10">
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="flex items-center gap-3 mb-8 md:mb-12">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: c.primary }}></span>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em]" style={{ color: c.primary }}>
              {theme.content?.hero?.badge}
            </span>
          </motion.div>

          {/* Scrolling Massive Text */}
          <div className="w-full overflow-hidden flex flex-col gap-2 md:gap-4 -ml-4 md:-ml-10">
            <motion.h1 style={{ x: heroX1, fontFamily: hf }} className="text-[15vw] md:text-[12vw] leading-[0.85] font-black tracking-tighter whitespace-nowrap">
              {theme.content?.hero?.headline}
            </motion.h1>
            <motion.h1 style={{ x: heroX2, fontFamily: hf, WebkitTextStroke: `2px ${c.foreground}`, color: 'transparent' }} className="text-[15vw] md:text-[12vw] leading-[0.85] font-black tracking-tighter whitespace-nowrap opacity-40 mix-blend-difference outline-text">
              {theme.content?.hero?.headline_2}
            </motion.h1>
          </div>

          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-10 w-full">
            <div className="col-span-1 md:col-span-6 lg:col-span-4">
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} 
                        className="text-base md:text-lg leading-relaxed font-medium opacity-80">
                {theme.content?.hero?.subheadline}
              </motion.p>
            </div>
            <div className="col-span-1 md:col-span-6 lg:col-span-8 flex flex-col sm:flex-row items-start md:items-end md:justify-end gap-4">
               <button className="w-full sm:w-auto px-8 py-5 text-[11px] font-bold uppercase tracking-[0.2em] transition-all hover:scale-[0.98]"
                       style={{ backgroundColor: c.primary, color: '#000' }}>
                 {theme.content?.hero?.cta1}
               </button>
               <button className="w-full sm:w-auto px-8 py-5 text-[11px] font-bold uppercase tracking-[0.2em] border transition-all hover:bg-white/5"
                       style={{ borderColor: c.border, color: c.foreground }}>
                 {theme.content?.hero?.cta2}
               </button>
            </div>
          </div>
        </div>

        {/* Abstract Background Element */}
        <div className="absolute right-0 top-1/4 w-[40vw] h-[60vh] opacity-20 pointer-events-none z-0">
          <NetworkGraphic color={c.primary} />
        </div>
      </section>

      {/* ── METRICS — Full width grid ──────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-b" style={{ borderColor: c.border }}>
        {theme.content?.metrics?.map((m: any, i: number) => (
          <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1, duration: 0.8 }} 
                      className="p-10 border-b md:border-b-0 md:border-r last:border-r-0 flex flex-col justify-center items-center text-center group relative overflow-hidden" 
                      style={{ borderColor: c.border, backgroundColor: c.background }}>
            {/* Hover Background */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" style={{ backgroundColor: c.primary }} />
            
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 transition-transform duration-500 group-hover:scale-105" style={{ fontFamily: hf, color: c.foreground }}>
              {m.value}
            </h3>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: c.primary }}>
              {m.label}
            </p>
          </motion.div>
        ))}
      </section>

      {/* ── MANIFESTO — High Contrast Inverted Block ──────────────────── */}
      <section className="py-32 md:py-48 px-6 md:px-10 text-center" style={{ backgroundColor: c.primary, color: '#000' }}>
        <motion.div {...fadeUp} className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-black leading-[1.1] tracking-tighter uppercase" style={{ fontFamily: hf }}>
            {theme.content?.manifesto || "WE DO NOT ADVISE. WE EXECUTE. IN A MARKET OF ENDLESS NOISE, WE DELIVER PURE, UNCOMPROMISING SIGNAL."}
          </h2>
        </motion.div>
      </section>

      {/* ── PRACTICE AREAS — Fluid Hover Accordion ─────────────────────── */}
      <section className="border-b" style={{ borderColor: c.border }}>
        <div className="flex flex-col md:flex-row h-auto md:h-[80vh]">
          {/* Header Column */}
          <div className="w-full md:w-1/4 p-10 border-b md:border-b-0 md:border-r flex flex-col justify-between" style={{ borderColor: c.border }}>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-4" style={{ color: c.primary }}>OPERATIONS</p>
              <h2 className="text-4xl font-black tracking-tighter uppercase" style={{ fontFamily: hf }}>Core<br/>Capabilities</h2>
            </div>
            <p className="text-xs uppercase tracking-widest opacity-40 hidden md:block">Hover to expand modules</p>
          </div>

          {/* Accordion Panels */}
          <div className="w-full md:w-3/4 flex flex-col md:flex-row h-[60vh] md:h-full">
            {(theme.content?.services || [
              { id: "01", title: "EXECUTIVE MANPOWER", desc: "We don't recruit; we extract and deploy. Securing top 0.1% talent for mission-critical turnarounds and aggressive scaling operations." },
              { id: "02", title: "CAPITAL RESTRUCTURING", desc: "Ruthless efficiency mapping. We disassemble bloated financial architectures and rebuild them for maximum velocity and yield." },
              { id: "03", title: "DIGITAL TRANSFORMATION", desc: "Automating the archaic. Replacing legacy human bottlenecks with scalable, high-frequency algorithmic systems." },
              { id: "04", title: "CRISIS MITIGATION", desc: "Deploying specialized strike teams to neutralize market volatility, regulatory threats, and operational hemorrhaging." }
            ]).map((svc: any, i: number) => {
              const isActive = activeSvc === i;
              return (
                <div 
                  key={svc.id}
                  onMouseEnter={() => setActiveSvc(i)}
                  onClick={() => setActiveSvc(i)}
                  className="group flex-1 border-b md:border-b-0 md:border-r last:border-r-0 relative overflow-hidden transition-all duration-700 ease-[0.16,1,0.3,1] cursor-pointer flex flex-col"
                  style={{ 
                    borderColor: c.border, 
                    flexGrow: isActive ? 4 : 1,
                    backgroundColor: isActive ? c.surface : c.background
                  }}
                >
                  {/* Vertical Title (Inactive State) */}
                  <div className={`absolute top-0 left-0 w-full h-full p-6 flex flex-col items-center justify-center transition-opacity duration-500 ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                     <span className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 opacity-50">{svc.id}</span>
                     <h3 className="text-xl font-black tracking-tighter uppercase md:-rotate-90 md:origin-center whitespace-nowrap" style={{ fontFamily: hf }}>
                       {svc.title}
                     </h3>
                  </div>

                  {/* Expanded Content (Active State) */}
                  <div className={`absolute inset-0 p-8 md:p-12 flex flex-col justify-between transition-opacity duration-700 delay-100 ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <div>
                      <span className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: c.primary }}>{svc.id}</span>
                      <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mt-4 mb-6 leading-tight" style={{ fontFamily: hf }}>
                        {svc.title}
                      </h3>
                      <p className="text-sm leading-relaxed max-w-sm opacity-80">
                        {svc.desc}
                      </p>
                    </div>
                    
                    {/* Abstract embedded visual per active state */}
                    <div className="h-32 w-full mt-auto relative overflow-hidden border" style={{ borderColor: c.border }}>
                      <GenerativePlaceholder 
                        variant="editorial" 
                        colors={c} 
                        keyword={svc.title || "abstract"} 
                        className="w-full h-full object-cover filter grayscale opacity-40 group-hover:opacity-70 transition-opacity duration-500"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CASE FILES (TRACK RECORD) — Stark List ────────────────────── */}
      <section className="py-24 md:py-40 px-6 md:px-10 border-b relative" style={{ borderColor: c.border }}>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div {...fadeUp} className="mb-20 flex justify-between items-end">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase" style={{ fontFamily: hf }}>Case Files</h2>
            <button className="text-[10px] font-bold uppercase tracking-[0.2em] border-b pb-1 hover:text-[#DFFF00] hover:border-[#DFFF00] transition-colors">
              Access Vault
            </button>
          </motion.div>

          <div className="flex flex-col border-t" style={{ borderColor: c.border }}>
            {(theme.content?.caseStudies || [
              { client: "NEXUS CAPITAL", sector: "Hedge Fund", result: "$2.1B Saved", desc: "Algorithmic risk assessment protocol combined with aggressive workforce optimization." },
              { client: "OMNI HEALTH", sector: "Bio-Tech", result: "IPO Ready", desc: "Pre-market structural compliance and elite R&D personnel acquisition." }
            ]).map((study: any, i: number) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 md:py-16 border-b group items-center relative overflow-hidden" 
                style={{ borderColor: c.border }}
              >
                {/* Background Hover Number */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 text-[15vw] font-black opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none" style={{ fontFamily: hf }}>
                  0{i + 1}
                </div>

                <div className="md:col-span-3 flex flex-col gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-50">Entity</span>
                  <h3 className="text-2xl md:text-3xl font-black tracking-tighter uppercase" style={{ fontFamily: hf }}>{study.client}</h3>
                </div>
                
                <div className="md:col-span-3 flex flex-col gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-50">Sector</span>
                  <p className="text-sm md:text-base font-bold uppercase">{study.sector}</p>
                </div>
                
                <div className="md:col-span-4 flex flex-col gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-50">Protocol / Outcome</span>
                  <p className="text-sm opacity-80">{study.desc}</p>
                </div>

                <div className="md:col-span-2 text-left md:text-right">
                  <span className="inline-block px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] border group-hover:bg-[#DFFF00] group-hover:text-black group-hover:border-[#DFFF00] transition-all" style={{ borderColor: c.border }}>
                    {study.result}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT — Monolithic Footer ───────────────────────────────── */}
      <section className="relative pt-32 pb-10 px-6 md:px-10 flex flex-col justify-between min-h-[80vh] overflow-hidden">
        
        {/* Massive Background Logo/Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] text-center opacity-[0.02] pointer-events-none z-0">
          <h1 className="text-[25vw] font-black leading-none uppercase tracking-tighter" style={{ fontFamily: hf }}>
            KINETIC
          </h1>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 max-w-7xl mx-auto w-full flex-1 items-center">
          <div className="md:col-span-7">
            <motion.h2 {...fadeUp} className="text-5xl md:text-7xl lg:text-[6rem] font-black tracking-tighter leading-[0.9] uppercase mb-8" style={{ fontFamily: hf }}>
              {theme.content?.contact?.headline}
            </motion.h2>
            <motion.p {...fadeUp} transition={{ delay: 0.1 }} className="text-lg opacity-60 max-w-md mb-10">
              {theme.content?.contact?.subheadline}
            </motion.p>
          </div>
          
          <div className="md:col-span-5 w-full flex flex-col gap-4">
             <input type="text" placeholder="ENTITY CLEARANCE [NAME]" className="w-full bg-transparent border-b p-5 text-[11px] font-bold uppercase tracking-[0.2em] focus:outline-none focus:border-[#DFFF00] transition-colors" style={{ borderColor: c.border, color: c.foreground }} />
             <input type="email" placeholder="SECURE COMM [EMAIL]" className="w-full bg-transparent border-b p-5 text-[11px] font-bold uppercase tracking-[0.2em] focus:outline-none focus:border-[#DFFF00] transition-colors" style={{ borderColor: c.border, color: c.foreground }} />
             <button className="w-full mt-6 p-6 text-[11px] font-bold uppercase tracking-[0.3em] transition-all hover:scale-[0.98]"
                     style={{ backgroundColor: c.foreground, color: c.background }}>
               {theme.content?.contact?.cta}
             </button>
          </div>
        </div>

        <div className="relative z-10 w-full mt-32 border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] opacity-50" style={{ borderColor: c.border }}>
          <p>© 2026 {theme.name}. RESTRICTED ACCESS.</p>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer">TERMS</span>
            <span className="hover:text-white cursor-pointer">PRIVACY</span>
            <span className="hover:text-white cursor-pointer">LEGAL</span>
          </div>
        </div>

      </section>
    </div>
  );
}
