"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { parseEasing, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";
import { DesignTheme } from "@/lib/theme/store";
import { Atom, Triangle, Code, Server, Terminal, Zap, Database, Box, Cloud, Wind, Boxes, Cpu, Activity, Sparkles } from "lucide-react";

interface Props { theme?: DesignTheme; }

// Helper component for parallax effect as requested by the user's template
const ParallaxWrapper = ({ children, speed }: { children: React.ReactNode, speed: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const yRange = useTransform(scrollYProgress, [0, 1], ["-10%", `${10 * speed}%`]);
  const y = useSpring(yRange, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="w-full h-full relative overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-[-10%] w-[120%] h-[120%]">
        {children}
      </motion.div>
    </div>
  );
};

const TECH_ICONS: Record<string, React.ReactNode> = {
  "React": <Atom className="w-5 h-5" />,
  "Next.js": <Triangle className="w-5 h-5" />,
  "TypeScript": <Code className="w-5 h-5" />,
  "Node.js": <Server className="w-5 h-5" />,
  "Python": <Terminal className="w-5 h-5" />,
  "FastAPI": <Zap className="w-5 h-5" />,
  "PostgreSQL": <Database className="w-5 h-5" />,
  "Docker": <Box className="w-5 h-5" />,
  "AWS": <Cloud className="w-5 h-5" />,
  "Tailwind CSS": <Wind className="w-5 h-5" />,
  "GraphQL": <Boxes className="w-5 h-5" />,
  "Redis": <Cpu className="w-5 h-5" />,
  "GSAP": <Activity className="w-5 h-5" />,
  "Framer Motion": <Sparkles className="w-5 h-5" />
};

export default function PortfolioTemplate({ theme: propTheme }: Props) {
  const mainRef = useRef<HTMLDivElement>(null);

  // Fallback theme to guarantee render if props are missing
  const theme = (propTheme || {
    name: "A. STUDIO",
    colors: { background: "#0a0a0a", foreground: "#ffffff", primary: "#ff3300", accent: "#00ffcc", surface: "#111111", border: "#222222" },
    typography: { headingFont: "Inter, sans-serif", bodyFont: "Inter, sans-serif" },
    aesthetics: { radius: "0px", shadow: "none" },
    motion: { easing: "power3.out", duration: { standard: 1000 } },
    content: {
      hero: { badge: "Independent Developer", headline: "DIGITAL \nARCHITECT", subheadline: "Forging high-performance web experiences with brutalist aesthetics and precision engineering.", cta1: "View Work", cta2: "Contact" },
      techStack: ["React", "Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "Node.js", "PostgreSQL", "Docker", "AWS", "Python"],
      services: [
        { title: "Creative Development", description: "Translating extreme designs into fluid, physics-based interactive web experiences." },
        { title: "Systems Architecture", description: "Designing robust, scalable backend infrastructures capable of handling intense data loads." },
        { title: "UI/UX & Branding", description: "Rejecting templates. Crafting bespoke, brand-defining interfaces that refuse to be ignored." }
      ],
      projects: [
        { title: "OBELISK.OS", metric: "Awwwards SOTD", description: "A high-end brutalist e-commerce platform built for a luxury streetwear brand. Headless Shopify + Next.js.", tech: ["Next.js", "Framer Motion", "Shopify"] },
        { title: "NEXUS FINTECH", metric: "Series A", description: "Complete redesign of a crypto trading dashboard focusing on real-time data visualization and extreme density.", tech: ["React", "D3.js", "WebSockets"] },
        { title: "AURA CORE", metric: "Open Source", description: "A lightweight physics animation engine specifically designed for creative coders.", tech: ["TypeScript", "WebGL", "Math"] }
      ],
      experience: [
        { year: "2024—PRES", role: "Senior Design Engineer", company: "Void Collective" },
        { year: "2021—2024", role: "Frontend Architect", company: "Neon Startup Inc." },
        { year: "2018—2021", role: "Creative Developer", company: "Agency XYZ" }
      ],
      testimonials: [
        { quote: "Refused to use our boring templates. Built something that actually won us awards.", name: "E. Director", role: "CEO", company: "TechNova" }
      ],
      contact: { headline: "INITIATE", subheadline: "Currently accepting project inquiries for Q3 2026. No standard templates. Serious inquiries only.", cta: "Send Transmission" }
    }
  }) as any;

  const c = theme.colors;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;
  const r = theme.aesthetics.radius;
  const dur = theme.motion.duration.standard / 1000;
  const ease = parseEasing(theme.motion.easing);

  // Split headline for character animation
  const headlineChars = theme.content.hero.headline.split("").map((char: string, i: number) => {
    if (char === " ") return <span key={i} className="inline-block w-[0.3em]">&nbsp;</span>;
    if (char === "\n") return <br key={i} />;
    return (
      <motion.span 
        key={i} 
        initial={{ y: 100, opacity: 0, rotate: 5 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.2 + (i * 0.03) }}
        className="inline-block origin-bottom overflow-hidden leading-[0.8]"
      >
        {char}
      </motion.span>
    );
  });

  // Reusable animation props
  const revealUp = {
    initial: { y: 60, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
  };

  const drawLine = {
    initial: { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true },
    transition: { duration: 1.5, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] }
  };

  return (
    <div ref={mainRef} className="overflow-hidden selection:bg-white selection:text-black min-h-screen" style={{ backgroundColor: c.background, color: c.foreground, fontFamily: bf }}>
      
      {/* ── NAV — Ultra minimal, brutalist ───────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference p-6 flex justify-between items-start pointer-events-none">
        <div className="font-bold text-xs uppercase tracking-[0.2em] pointer-events-auto cursor-pointer" style={{ fontFamily: hf, color: "#fff" }}>
          {theme.name} <br/> <span className="opacity-50 text-[9px] tracking-[0.3em]">EST. 2026</span>
        </div>
        <div className="flex flex-col items-end gap-1 pointer-events-auto">
          {Object.keys(theme.pages || {}).length > 0 ? (
            Object.keys(theme.pages || {}).map((item) => (
              <span key={item} className="text-[10px] font-bold uppercase tracking-[0.1em] text-white hover:italic cursor-pointer transition-all duration-300">
                {item}
              </span>
            ))
          ) : (
            ["Work", "About", "Services", "Contact"].map((item) => (
              <span key={item} className="text-[10px] font-bold uppercase tracking-[0.1em] text-white hover:italic cursor-pointer transition-all duration-300">
                {item}
              </span>
            ))
          )}
        </div>
      </nav>

      {/* ── HERO — Broken grid, massive typography ───────────────────── */}
      <section className="relative min-h-screen pt-32 pb-20 px-6 md:px-12 flex flex-col justify-between">
        <div className="grid grid-cols-12 gap-6 relative z-10">
          <div className="col-span-12 md:col-span-10 md:col-start-2">
            <motion.span 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }}
              className="block text-[10px] font-bold uppercase tracking-[0.4em] mb-8" style={{ color: c.accent }}
            >
              [ {theme.content.hero.badge} ]
            </motion.span>
            <h1 className="font-black uppercase tracking-[-0.04em] mix-blend-difference z-20 relative leading-[0.85]" 
                style={{ fontFamily: hf, fontSize: "clamp(2.5rem, 8vw, 7rem)", color: c.foreground }}>
              {headlineChars}
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 mt-20 relative z-10">
          <div className="col-span-12 md:col-span-4 md:col-start-8">
            <motion.p 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.8 }}
              className="text-sm leading-[1.6] mb-8" style={{ color: alpha(c.foreground, 0.7) }}
            >
              {theme.content.hero.subheadline}
            </motion.p>
            <motion.div 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }}
              className="flex items-center gap-4"
            >
              <button className="h-12 px-8 text-[11px] font-bold tracking-[0.15em] uppercase hover:invert transition-all"
                style={{ backgroundColor: c.foreground, color: c.background, borderRadius: r }}>
                {theme.content.hero.cta1}
              </button>
              <button className="text-[11px] font-bold tracking-[0.15em] uppercase hover:italic transition-all relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-current after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform"
                style={{ color: c.foreground }}>
                {theme.content.hero.cta2}
              </button>
            </motion.div>
          </div>
        </div>

        {/* Abstract hero image offset behind text */}
        <div className="absolute top-1/4 right-0 w-[50vw] h-[60vh] opacity-30 md:opacity-100 z-0 hidden md:block">
           <ParallaxWrapper speed={0.5}>
             <GenerativePlaceholder 
               colors={{ ...c, surface: c.surface || c.background || '#111' }} 
               variant="abstract" 
               keyword={theme.content.imageKeywords?.hero || "abstract digital"} 
               className="w-full h-full" 
             />
           </ParallaxWrapper>
        </div>
      </section>

      {/* ── ABOUT / ETHOS — Editorial Paragraph ─────────────────────── */}
      <section className="py-32 px-6 md:px-12" style={{ backgroundColor: c.surface }}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6 items-center">
          <motion.div {...revealUp} className="col-span-12 md:col-span-4 order-2 md:order-1 mt-12 md:mt-0">
             <div className="aspect-[3/4] w-full max-w-[400px]">
               <ParallaxWrapper speed={0.3}>
                 <GenerativePlaceholder 
                   colors={{ ...c, surface: c.surface || c.background || '#111' }} 
                   variant="portrait" 
                   keyword={theme.content.imageKeywords?.atmosphere || "portrait photography"} 
                   className="w-full h-full" 
                 />
               </ParallaxWrapper>
             </div>
          </motion.div>
          <div className="col-span-12 md:col-span-7 md:col-start-6 order-1 md:order-2">
            <motion.p {...revealUp} className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6" style={{ color: c.accent }}>01 // Ethos</motion.p>
            <motion.h2 {...revealUp} className="font-medium tracking-tight leading-[1.1]" 
                style={{ fontFamily: hf, fontSize: "clamp(2rem, 4.5vw, 4.5rem)", color: c.foreground }}>
              Rejecting <span className="italic" style={{ color: alpha(c.foreground, 0.4) }}>mediocrity</span>.<br/> 
              Building digital experiences that demand attention through tension, speed, and precision.
            </motion.h2>
            <motion.div {...drawLine} className="mt-12 w-full h-[1px] origin-left" style={{ backgroundColor: c.border }} />
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE (TIMELINE) — Professional requirement ────────── */}
      <section className="py-32 px-6 md:px-12" style={{ backgroundColor: c.background }}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6">
          <motion.div {...revealUp} className="col-span-12 md:col-span-4 mb-12 md:mb-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6" style={{ color: alpha(c.foreground, 0.4) }}>02 // Experience</p>
            <h3 className="text-4xl md:text-6xl font-black uppercase" style={{ fontFamily: hf }}>Career <br/>Trajectory</h3>
          </motion.div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <motion.div {...drawLine} className="w-full h-[1px] origin-left" style={{ backgroundColor: c.border }} />
            {theme.content.experience?.map((exp: any, i: number) => (
              <motion.div 
                key={i} 
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b group"
                style={{ borderColor: alpha(c.border, 0.5) }}
              >
                <div className="flex-1">
                  <h4 className="text-xl md:text-3xl font-bold uppercase tracking-tight group-hover:pl-4 transition-all duration-300" style={{ fontFamily: hf }}>{exp.company}</h4>
                </div>
                <div className="md:w-1/3">
                  <p className="text-sm font-medium" style={{ color: alpha(c.foreground, 0.8) }}>{exp.role}</p>
                </div>
                <div className="md:w-1/4 md:text-right">
                  <p className="text-[11px] font-mono tracking-[0.1em]" style={{ color: alpha(c.foreground, 0.4) }}>[{exp.year}]</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS — Asymmetrical / Broken Grid ───────────────────── */}
      <section className="py-32 px-6 md:px-12" style={{ backgroundColor: c.surface }}>
        <div className="max-w-[1400px] mx-auto">
          <motion.div {...revealUp} className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-4" style={{ color: c.primary }}>03 // Selected Work</p>
              <h3 className="text-5xl md:text-8xl font-black uppercase tracking-[-0.03em]" style={{ fontFamily: hf }}>Archives</h3>
            </div>
            <p className="text-[11px] uppercase tracking-[0.1em] underline underline-offset-4 hidden md:block cursor-pointer">Index View →</p>
          </motion.div>

          <div className="space-y-32">
            {theme.content.projects?.map((project: any, i: number) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div {...revealUp} key={`${project.title || 'project'}-${i}`} className="grid grid-cols-12 gap-6 items-center group">
                  <>
                    {/* Image container spanning odd columns */}
                    <div className={`col-span-12 md:col-span-8 overflow-hidden relative cursor-pointer ${isEven ? 'md:order-1' : 'md:col-start-5 md:order-2'}`}>
                      <div className={`aspect-[4/3] md:aspect-[16/10] w-full overflow-hidden ${r ? `rounded-[${r}]` : ''}`}>
                        <ParallaxWrapper speed={0.4}>
                          <GenerativePlaceholder 
                            colors={{ ...c, surface: c.surface || c.background || '#111' }} 
                            variant="editorial"
                            keyword={theme.content.imageKeywords?.products?.[i] || project.title}
                            className="w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                          />
                        </ParallaxWrapper>
                      </div>
                      {/* Hover reveal text on image */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                        <span className="text-white text-sm uppercase tracking-[0.3em] font-bold border border-white px-6 py-3">View Case</span>
                      </div>
                    </div>

                    {/* Project Details overlapping or placed asymmetrically */}
                    <div className={`col-span-12 md:col-span-4 flex flex-col justify-center ${isEven ? 'md:order-2 md:-ml-12 z-10' : 'md:order-1 md:-mr-12 z-10 md:text-right'}`}>
                      <div className="p-8 md:p-10 backdrop-blur-md" style={{ backgroundColor: alpha(c.background, 0.85), border: `1px solid ${c.border}` }}>
                        <p className="text-[9px] uppercase tracking-[0.3em] font-bold mb-4" style={{ color: alpha(c.foreground, 0.5) }}>
                          {project.tech?.join(" // ")}
                        </p>
                        <h4 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4" style={{ fontFamily: hf }}>
                          {project.title}
                        </h4>
                        <p className="text-sm leading-[1.6] mb-6" style={{ color: alpha(c.foreground, 0.7) }}>
                          {project.description}
                        </p>
                        <span className="inline-block text-[10px] font-bold uppercase tracking-[0.1em] px-3 py-1" style={{ backgroundColor: c.foreground, color: c.background }}>
                          {project.metric}
                        </span>
                      </div>
                    </div>
                  </>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TECH STACK MARQUEE — Infinite Auto-Scrolling ────────────────── */}
      <section className="py-20 overflow-hidden" style={{ backgroundColor: c.accent, color: c.background }}>
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 20, repeat: Infinity }}
          className="flex whitespace-nowrap"
        >
           {/* Duplicate array multiple times to ensure it fills the screen and loops seamlessly */}
           {[...(theme.content.techStack || []), ...(theme.content.techStack || []), ...(theme.content.techStack || []), ...(theme.content.techStack || [])].map((tech, i) => (
             <div key={i} className="flex items-center flex-shrink-0 px-8">
               <span className="text-[12px] font-bold">{TECH_ICONS[tech] || <Cpu className="w-5 h-5" />}</span>
               <span className="text-5xl md:text-8xl font-black uppercase tracking-tighter mx-4" style={{ fontFamily: hf }}>
                 {tech}
               </span>
               <span className="text-3xl font-black opacity-30">/</span>
             </div>
           ))}
        </motion.div>
      </section>

      {/* ── SERVICES / CAPABILITIES — Accordion style ───────────────── */}
      <section className="py-32 px-6 md:px-12" style={{ backgroundColor: c.background }}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6">
           <motion.div {...revealUp} className="col-span-12 md:col-span-4 mb-12 md:mb-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6" style={{ color: alpha(c.foreground, 0.4) }}>04 // Capabilities</p>
            <h3 className="text-4xl md:text-6xl font-black uppercase" style={{ fontFamily: hf }}>System <br/>Operations</h3>
          </motion.div>
          <div className="col-span-12 md:col-span-8">
             <motion.div {...drawLine} className="w-full h-[1px] origin-left" style={{ backgroundColor: c.border }} />
             {theme.content.services?.map((service: any, i: number) => (
               <motion.div 
                 key={i} 
                 initial={{ y: 30, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6, delay: i * 0.1 }}
                 className="border-b relative overflow-hidden group cursor-pointer" 
                 style={{ borderColor: alpha(c.border, 0.5) }}
               >
                  <div className="py-10 grid grid-cols-12 gap-4 items-start relative z-10">
                    <div className="col-span-2 md:col-span-1 text-[10px] font-mono tracking-[0.2em] mt-2" style={{ color: c.primary }}>0{i+1}</div>
                    <div className="col-span-10 md:col-span-5 text-2xl md:text-3xl font-bold uppercase tracking-tight" style={{ fontFamily: hf }}>
                      {service.title}
                    </div>
                    <div className="col-span-12 md:col-span-6 mt-4 md:mt-0 text-sm leading-[1.6]" style={{ color: alpha(c.foreground, 0.6) }}>
                      {service.description}
                    </div>
                  </div>
                  {/* Hover background slide */}
                  <div className="absolute inset-0 bg-white/5 transform scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-in-out z-0"></div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT — Split screen gigantic type ────────────────────── */}
      <section className="py-32 px-6 md:px-12 relative overflow-hidden" style={{ backgroundColor: c.surface }}>
        <motion.div {...drawLine} className="absolute top-0 left-0 w-full h-[1px] origin-left" style={{ backgroundColor: c.border }} />
        
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6 items-end relative z-10">
          <motion.div {...revealUp} className="col-span-12 md:col-span-7">
            <h2 className="text-6xl md:text-[6rem] font-black uppercase leading-[0.85] tracking-tighter" style={{ fontFamily: hf, color: c.foreground }}>
              {theme.content.contact.headline.split('').map((char: string, i: number) => <span key={i} className="inline-block hover:-translate-y-4 transition-transform duration-300">{char}</span>)}
            </h2>
          </motion.div>
          <motion.div {...revealUp} transition={{ duration: 0.8, delay: 0.2 }} className="col-span-12 md:col-span-4 md:col-start-9 pb-4 mt-12 md:mt-0">
            <p className="text-sm leading-[1.6] mb-8" style={{ color: alpha(c.foreground, 0.6) }}>
              {theme.content.contact.subheadline}
            </p>
            <div className="flex flex-col md:flex-row gap-4 max-w-xl">
               <input type="email" placeholder="ENTER EMAIL" className="bg-transparent border-b-2 outline-none py-4 text-xs tracking-[0.3em] uppercase focus:border-white transition-colors w-full" style={{ borderColor: alpha(c.border, 0.5), color: c.foreground }} />
               <button className="px-10 py-4 text-[10px] font-bold tracking-[0.3em] uppercase transition-all hover:bg-transparent hover:border-white border-2 shrink-0"
                       style={{ backgroundColor: c.foreground, color: c.background, borderColor: c.foreground }}>
                 {theme.content.contact.cta}
               </button>
            </div>
          </motion.div>
        </div>
        
        {/* Massive background watermark */}
        <div className="absolute -bottom-10 -right-10 text-[30vw] font-black leading-none opacity-[0.03] pointer-events-none uppercase" style={{ fontFamily: hf }}>
          SYS
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────── */}
      <footer className="px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6" style={{ backgroundColor: c.background, borderTop: `1px solid ${c.border}` }}>
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 flex items-center justify-center text-[10px] font-black uppercase" style={{ backgroundColor: c.foreground, color: c.background, fontFamily: hf }}>
            {theme.name.charAt(0)}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{theme.name} © 2026</span>
        </div>
        
        <div className="flex gap-8">
          {["Github", "Twitter(X)", "LinkedIn", "Read.cv"].map((link) => (
            <a key={link} href="#" className="text-[10px] font-bold uppercase tracking-[0.1em] hover:italic hover:opacity-100 transition-all opacity-50">
              {link}
            </a>
          ))}
        </div>

        <div className="text-[9px] font-mono tracking-[0.2em] uppercase opacity-30 text-center md:text-right">
          LAT: 14.56 / LNG: 121.13<br/>
          ALL RIGHTS RESERVED
        </div>
      </footer>

    </div>
  );
}
