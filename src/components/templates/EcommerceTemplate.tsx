"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { parseEasing, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";
import { DesignTheme } from "@/lib/theme/store";

interface Props { theme?: DesignTheme; }

export default function EcommerceTemplate({ theme: providedTheme }: Props) {
  // Provide fallback theme data if none is passed (for standalone preview)
  const defaultTheme: any = {
    name: "A/A_STUDIO",
    colors: { background: "#0a0a0a", foreground: "#f0f0f0", primary: "#ffffff", accent: "#ff3300", surface: "#111111", border: "#222222" },
    aesthetics: { radius: "0px", shadow: "none", glassmorphism: false },
    typography: { headingFont: "system-ui, sans-serif", bodyFont: "system-ui, sans-serif", baseSize: 16, scale: 1.2 },
    motion: { duration: { fast: 300, standard: 600, slow: 900 }, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    content: {
      hero: { badge: "SYS.INIT", headline: "BRUTALIST ELEGANCE", subheadline: "A rejection of the ordinary. Precision engineered for the discerning eye.", cta1: "Explore", cta2: "Read Manifesto", stats: [] },
      services: [
        { icon: "box", title: "Material", description: "Sourced from the edge of the world. uncompromising quality." },
        { icon: "box", title: "Form", description: "Dictated by function, refined by obsession." },
        { icon: "box", title: "Void", description: "The space between defines the structure." }
      ],
      projects: [
        { title: "Object 01", metric: "SS_26", tech: ["Titanium", "Silk"], description: "A study in structural tension." },
        { title: "Artifact B", metric: "FW_26", tech: ["Carbon", "Wool"], description: "Absorbing light, projecting authority." }
      ],
      testimonials: [{ quote: "An aesthetic violence that feels remarkably serene.", name: "V. Director", role: "Curator", company: "A/A_STUDIO" }]
    }
  };

  const theme = providedTheme || defaultTheme;

  const ease = parseEasing(theme.motion.easing) as any;
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;

  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const containerRef = useRef(null);

  // High-performance scroll physics
  const { scrollYProgress } = useScroll({ target: containerRef });
  const physicsScroll = useSpring(scrollYProgress, { stiffness: 80, damping: 20, restDelta: 0.001 });

  // Custom Parallax Transforms
  const heroY = useTransform(physicsScroll, [0, 1], ["0%", "40%"]);
  const heroScale = useTransform(physicsScroll, [0, 0.2], [1, 1.05]);
  const heroOpacity = useTransform(physicsScroll, [0, 0.3], [1, 0]);
  const textParallax = useTransform(physicsScroll, [0.1, 0.5], ["0%", "20%"]);

  const contact = theme.content.contact || {
    headline: "Inquire",
    subheadline: "For custom inquiries or private appointments.",
    cta: "Contact Us"
  };

  const projectsToRender = theme.content.projects || (theme.content as any).products || [];

  return (
    <div ref={containerRef} style={{ backgroundColor: c.background, color: c.foreground, fontFamily: bf }} className="overflow-hidden selection:bg-white selection:text-black min-h-screen">

      {/* ── NAV — ultra minimal, mix-blend, staggering entrance ────────────────────────── */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: dur * 1.5, ease, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-[100] mix-blend-difference pointer-events-none"
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between pointer-events-auto">
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="text-xs font-black tracking-[0.4em] uppercase text-white cursor-pointer origin-left"
            style={{ fontFamily: hf }}
          >
            {theme.name}
          </motion.span>
          <div className="hidden md:flex items-center gap-12 text-[10px] tracking-[0.3em] uppercase font-bold text-white/50">
            {Object.keys(theme.pages || {}).length > 0 ? (
              Object.keys(theme.pages || {}).map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1), duration: dur, ease }}
                  className="cursor-pointer hover:text-white transition-colors duration-500 relative group uppercase"
                >
                  {item}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500 ease-out" />
                </motion.span>
              ))
            ) : (
              ["Collection", "Atelier", "Archive"].map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1), duration: dur, ease }}
                  className="cursor-pointer hover:text-white transition-colors duration-500 relative group"
                >
                  {item}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500 ease-out" />
                </motion.span>
              ))
            )}
          </div>
          <div className="flex items-center gap-8 text-white/50 text-[10px] tracking-[0.2em] uppercase font-bold">
            <span className="cursor-pointer hover:text-white transition-colors">Menu</span>
            <span className="cursor-pointer hover:text-white transition-colors">Cart [0]</span>
          </div>
        </div>
      </motion.nav>

      {/* ── HERO — Broken grid, overlapping elements, heavy parallax ─────── */}
      <section className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden bg-black text-white">

        {/* Generative BG with Scale & Y Parallax */}
        <motion.div style={{ y: heroY, scale: heroScale, opacity: heroOpacity }} className="absolute inset-0 w-full h-[120%] -top-[10%] origin-top">
          <GenerativePlaceholder
            colors={{ ...c, background: '#000', foreground: '#fff', surface: c.surface || c.background || '#111' }}
            variant="hero"
            keyword={theme.content.imageKeywords?.hero || "fashion luxury"}
            className="w-full h-full object-cover opacity-50 grayscale"
          />
          {/* Aggressive Vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black mix-blend-multiply" />
        </motion.div>

        {/* Hero Content - Brutalist alignment */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 h-full flex flex-col justify-between py-24 md:py-32">

          <div className="flex justify-between items-start mt-12 md:mt-0">
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: dur * 2, ease, delay: 0.5 }}
              className="w-32 md:w-64 h-[1px] bg-white/30 origin-left mt-4"
            />
            <motion.p
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-[9px] tracking-[0.5em] uppercase text-white/50 text-right max-w-[200px]"
            >
              {theme.content.hero.subheadline}
            </motion.p>
          </div>

          <div className="relative">
            {/* Absolute positioned floating badge - Moved behind text for overlap */}
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1.2, type: "spring", stiffness: 100, damping: 20 }}
              className="absolute -top-10 left-0 md:left-auto md:right-[20%] w-32 h-32 rounded-full flex items-center justify-center text-[8px] tracking-[0.2em] text-center p-2 backdrop-blur-md border border-white/10 z-0 mix-blend-difference"
              style={{ backgroundColor: alpha(c.accent, 0.8), color: '#000' }}
            >
              {theme.content.hero.badge}
            </motion.div>

            <motion.h1
              className="font-black leading-[0.75] tracking-[-0.05em] uppercase mix-blend-difference relative z-10"
              style={{ fontFamily: hf, fontSize: "clamp(4.5rem, 16vw, 15rem)" }}
            >
              {theme.content.hero.headline.split(' ').map((word: string, i: number) => (
                <span key={i} className="block overflow-hidden pb-4 -mb-4">
                  <motion.span
                    initial={{ y: "110%", rotate: 5 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ delay: 0.1 + (i * 0.15), duration: 1.4, ease }}
                    className="block origin-bottom-left"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h1>
          </div>
        </div>

        {/* Scroll down wire - Brutalist */}
        <motion.div
          initial={{ height: 0 }} animate={{ height: "15vh" }} transition={{ delay: 1.5, duration: 1.5, ease }}
          className="absolute bottom-0 left-6 md:left-12 w-[1px] bg-white/40 origin-bottom"
        />
      </section>

      {/* ── STATEMENT — Sticky scrolling text effect ───── */}
      <section className="relative min-h-[120vh] px-6 md:px-12 py-32" style={{ backgroundColor: c.background }}>
        <div className="sticky top-1/3 max-w-[1200px] mx-auto text-center md:text-left">
          <motion.div style={{ y: textParallax }}>
            <p className="text-[10px] tracking-[0.4em] uppercase font-bold mb-12 block" style={{ color: alpha(c.foreground, 0.4) }}>
              Manifesto.01
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: dur * 2, ease }}
              className="font-medium leading-[1.1] tracking-[-0.03em] uppercase"
              style={{ fontFamily: hf, color: c.foreground, fontSize: "clamp(2.5rem, 6vw, 5.5rem)" }}
            >
              {theme.content.services?.[0]?.description || "True luxury resides in the unseen details. A deliberate rebellion against the ordinary."}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── CATEGORIES — Broken, overlapping masonry ────────────────────────────── */}
      <section className="px-6 md:px-12 pb-40 relative z-10" style={{ backgroundColor: c.background }}>
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row gap-8 md:gap-0 h-auto md:h-[90vh] items-center justify-center relative">
            {[
              { title: "Apparel", align: "self-start md:-mr-12 md:mt-20 z-10", size: "w-full md:w-[35%] aspect-[3/4]" },
              { title: "Artifacts", align: "self-center z-30 shadow-2xl", size: "w-full md:w-[25%] aspect-[2/3]" },
              { title: "Objects", align: "self-end md:-ml-20 md:-mt-32 z-20", size: "w-full md:w-[45%] aspect-video" }
            ].map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 150, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 1.2, ease, delay: i * 0.2 }}
                className={`relative overflow-hidden group ${cat.align} ${cat.size}`}
                style={{ borderRadius: r === '0' ? '0' : '4px', border: `1px solid ${alpha(c.border, 0.5)}` }}
              >
                <motion.div
                  className="absolute inset-0 w-full h-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                >
                  <GenerativePlaceholder
                    variant="editorial"
                    colors={{ ...c, surface: c.surface || c.background || '#111' }}
                    keyword={theme.content.imageKeywords?.atmosphere || cat.title}
                    className="w-full h-full object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                  />
                </motion.div>

                {/* Brutalist Title Block */}
                <div className="absolute top-0 left-0 p-4 mix-blend-difference pointer-events-none">
                  <span className="text-[10px] tracking-[0.3em] font-mono text-white opacity-50 block mb-2">[0{i + 1}]</span>
                  <h3 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter" style={{ fontFamily: hf }}>
                    {cat.title}
                  </h3>
                </div>

                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30 text-white" style={{ background: alpha(c.background, 0.4) }}>
                    <span className="text-xs">↗</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS — Extreme editorial layout, overlapping text/images ── */}
      <section className="px-6 md:px-12 pb-40 pt-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-[1400px] mx-auto">

          <div className="mb-32 flex items-center gap-8 relative">
            <h2 className="text-[12vw] leading-none font-black uppercase tracking-tighter absolute -top-10 -left-4 pointer-events-none select-none z-0" style={{ fontFamily: hf, color: alpha(c.foreground, 0.03) }}>
              INDEX
            </h2>
            <div className="flex-1 h-[1px] relative z-10" style={{ backgroundColor: alpha(c.foreground, 0.2) }} />
            <span className="text-[10px] tracking-[0.4em] uppercase font-bold relative z-10" style={{ color: alpha(c.foreground, 0.5) }}>Curated Selection</span>
          </div>

          <div className="space-y-40 md:space-y-64">
            {projectsToRender.map((project: any, i: number) => {
              const isReversed = i % 2 !== 0;
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-20%" }}
                  className={`relative flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center`}
                >
                  {/* Image Block */}
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0, rotate: isReversed ? 2 : -2 }}
                    whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ duration: 1.4, ease }}
                    className="w-full md:w-[60%] z-10 relative"
                  >
                    <div className="aspect-[4/5] overflow-hidden group" style={{ borderRadius: r === '0' ? '0' : '8px' }}>
                      <GenerativePlaceholder
                        variant={(["product", "editorial"] as const)[i % 2]}
                        colors={{ ...c, surface: c.surface || c.background || '#111' }}
                        keyword={project.tech?.[0] || project.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-[2s] ease-out"
                      />
                    </div>
                    {/* Floating metric */}
                    <div className={`absolute ${isReversed ? '-left-6' : '-right-6'} top-1/4 -rotate-90 origin-center hidden md:block mix-blend-difference z-20`}>
                      <span className="text-sm tracking-[0.5em] text-white font-bold opacity-30">{project.metric || 'FW_26'}</span>
                    </div>
                  </motion.div>

                  {/* Text Block - intentionally overlapping the image on desktop */}
                  <motion.div
                    initial={{ x: isReversed ? 50 : -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1.2, ease, delay: 0.2 }}
                    className={`w-full md:w-[50%] mt-8 md:mt-0 z-20 md:absolute ${isReversed ? 'md:left-[5%]' : 'md:right-[5%]'} pointer-events-none`}
                  >
                    <div
                      className={`p-8 md:p-14 pointer-events-auto shadow-2xl transition-transform hover:-translate-y-2 duration-500`}
                      style={{
                        backgroundColor: c.background,
                        border: `1px solid ${alpha(c.border, 0.8)}`
                      }}
                    >
                      <div className="flex justify-between items-start mb-6">
                        <span className="text-[10px] tracking-[0.4em] uppercase font-bold" style={{ color: c.accent }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="flex gap-2">
                          {project.tech.map((t: string) => (
                            <span key={t} className="text-[8px] uppercase tracking-wider px-2 py-1 border" style={{ borderColor: alpha(c.border, 0.5), color: alpha(c.foreground, 0.6) }}>{t}</span>
                          ))}
                        </div>
                      </div>

                      <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6 leading-[0.9]" style={{ fontFamily: hf, color: c.foreground }}>
                        {project.title.split(' ').map((w: string, idx: number) => <span key={idx} className="block">{w}</span>)}
                      </h3>

                      <p className="text-sm leading-relaxed mb-10 max-w-sm" style={{ color: alpha(c.foreground, 0.6) }}>
                        {project.description}
                      </p>

                      <button className="relative group overflow-hidden px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] border" style={{ borderColor: c.foreground, color: c.foreground }}>
                        <span className="relative z-10 group-hover:text-background transition-colors duration-500">Acquire Object</span>
                        <div className="absolute inset-0 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out z-0" style={{ backgroundColor: c.foreground }} />
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── VALUES — Vertical accordion style list ──────── */}
      <section className="py-32" style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="text-[10px] tracking-[0.4em] uppercase font-bold mb-20" style={{ color: alpha(c.foreground, 0.4) }}>
            Core Tenets
          </h2>
          <div className="flex flex-col border-t" style={{ borderColor: c.border }}>
            {(theme.content.services || []).slice(0, 4).map((s: any, i: number) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group border-b py-10 md:py-16 flex flex-col md:flex-row md:items-center justify-between cursor-pointer relative overflow-hidden"
                style={{ borderColor: c.border }}
              >
                {/* Hover Reveal Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/5 transform translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out z-0" />

                <div className="flex items-start md:items-center gap-8 mb-4 md:mb-0 relative z-10">
                  <span className="text-sm font-mono opacity-20 group-hover:opacity-100 transition-opacity duration-300" style={{ color: c.accent }}>0{i + 1}</span>
                  <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter group-hover:translate-x-4 transition-transform duration-500" style={{ fontFamily: hf, color: c.foreground }}>
                    {s.title}
                  </h3>
                </div>
                <div className="relative z-10 overflow-hidden max-w-sm">
                  <p className="text-xs leading-relaxed md:text-right text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-500 group-hover:from-white group-hover:to-white transition-all duration-500" style={{ WebkitTextFillColor: alpha(c.foreground, 0.4) }}>
                    {s.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL — Marquee style bleeding off screen ──────── */}
      <section className="py-40 overflow-hidden flex items-center relative" style={{ backgroundColor: c.foreground, color: c.background }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="flex whitespace-nowrap relative z-10">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
            className="flex items-center gap-16 text-6xl md:text-[8rem] font-black uppercase tracking-tighter leading-none"
            style={{ fontFamily: hf }}
          >
            <span className="mix-blend-difference text-white">&ldquo;{theme.content.testimonials?.[0]?.quote || "Redefining premium."}&rdquo;</span>
            <span className="text-[2rem] font-mono opacity-30">— {theme.content.testimonials?.[0]?.name || "Director"}</span>
            <span className="mix-blend-difference text-white">&ldquo;{theme.content.testimonials?.[0]?.quote || "Redefining premium."}&rdquo;</span>
            <span className="text-[2rem] font-mono opacity-30">— {theme.content.testimonials?.[0]?.name || "Director"}</span>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER — Brutalist grid, massive contact block ─────────────────────── */}
      <footer className="pt-32 pb-12" style={{ backgroundColor: c.background }}>
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-32">
            {/* Massive CTA */}
            <div className="md:col-span-8">
              <h2 className="text-6xl md:text-[6rem] leading-[0.85] font-black uppercase tracking-tighter mb-12" style={{ fontFamily: hf, color: c.foreground }}>
                {contact.headline.split('').map((char: string, i: number) => <span key={i} className="inline-block hover:-translate-y-4 transition-transform duration-300">{char}</span>)}
              </h2>
              <div className="flex flex-col md:flex-row gap-4 max-w-xl">
                <input
                  type="email"
                  placeholder="ENTER EMAIL"
                  className="bg-transparent border-b-2 outline-none py-4 text-xs tracking-[0.3em] uppercase focus:border-white transition-colors w-full"
                  style={{ borderColor: alpha(c.border, 0.5), color: c.foreground }}
                />
                <button
                  className="px-10 py-4 text-[10px] font-bold tracking-[0.3em] uppercase transition-all hover:bg-transparent hover:border-white border-2 shrink-0"
                  style={{ backgroundColor: c.foreground, color: c.background, borderColor: c.foreground }}
                >
                  {contact.cta}
                </button>
              </div>
            </div>

            {/* Links */}
            <div className="md:col-span-4 grid grid-cols-2 gap-8 md:justify-items-end mt-8 md:mt-0">
              {[
                { title: "Explore", links: ["Collections", "Archive", "Exhibitions", "Journal"] },
                { title: "Legal", links: ["Client Care", "Shipping", "Terms", "Privacy"] },
              ].map(col => (
                <div key={col.title}>
                  <p className="text-[10px] tracking-[0.4em] uppercase font-bold mb-8" style={{ color: alpha(c.foreground, 0.3) }}>
                    {col.title}
                  </p>
                  <div className="space-y-4">
                    {col.links.map(link => (
                      <p key={link} className="text-[11px] uppercase tracking-widest cursor-pointer hover:text-white transition-colors"
                        style={{ color: alpha(c.foreground, 0.6) }}>{link}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row items-end justify-between pt-8 border-t relative" style={{ borderColor: alpha(c.border, 0.2) }}>
            <span className="text-[15vw] font-black tracking-tighter leading-[0.7] opacity-[0.02] select-none absolute bottom-0 left-0 pointer-events-none origin-bottom" style={{ fontFamily: hf, color: c.foreground }}>
              {theme.name}
            </span>
            <div className="relative z-10 flex flex-col gap-2">
              <span className="text-[10px] tracking-widest uppercase" style={{ color: alpha(c.foreground, 0.4) }}>
                © 2026 {theme.name}.
              </span>
              <span className="text-[9px] font-mono" style={{ color: alpha(c.foreground, 0.2) }}>
                AESTHETIC: BRUTAL // PHYSICS: SPRING
              </span>
            </div>
            <span className="text-[9px] font-mono relative z-10 mt-4 md:mt-0 uppercase tracking-widest" style={{ color: alpha(c.foreground, 0.2) }}>
              Back to top ↑
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
