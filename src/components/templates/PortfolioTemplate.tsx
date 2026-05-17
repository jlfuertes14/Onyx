"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

const TECH_ICONS: Record<string, string> = {
  "React": "⚛", "Next.js": "▲", "TypeScript": "TS", "Node.js": "⬡",
  "Python": "🐍", "FastAPI": "⚡", "PostgreSQL": "🐘", "Docker": "🐳",
  "AWS": "☁", "Tailwind CSS": "🌊", "GraphQL": "◈", "Redis": "◎",
};

function useTypingEffect(words: string[], speed = 80, pause = 2000) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const current = words[wordIdx % words.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIdx < current.length) { setDisplayed(current.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }
        else { setTimeout(() => setDeleting(true), pause); }
      } else {
        if (charIdx > 0) { setDisplayed(current.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }
        else { setDeleting(false); setWordIdx(w => w + 1); }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return displayed;
}

export default function PortfolioTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const shadow = theme.aesthetics.shadow;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;

  const typedText = useTypingEffect([theme.content.hero.headline, "Building Products People Love", "Turning Ideas Into Reality"]);

  useEffect(() => {
    if (!theme.content.testimonials?.length) return;
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % theme.content.testimonials.length), 4000);
    return () => clearInterval(t);
  }, [theme.content.testimonials?.length]);

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: bf }}>

      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{ backgroundColor: `${c.background}e8`, backdropFilter: "blur(12px)", borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-[1200px] mx-auto px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center"
              style={{ backgroundColor: c.primary, color: c.background, fontFamily: hf }}>P</div>
            <span className="text-sm font-bold tracking-tight" style={{ fontFamily: hf }}>{theme.name}</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-[11px] font-medium">
            {["Work", "About", "Contact"].map(item => (
              <span key={item} className="cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{item}</span>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-[9px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 rounded-full"
              style={{ backgroundColor: alpha(c.accent, 0.12), color: c.accent, border: `1px solid ${alpha(c.accent, 0.25)}` }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: c.accent }} />
              Available
            </span>
            <button className="text-[10px] font-bold tracking-[0.1em] uppercase px-4 py-2 transition-all active:scale-95"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
              {theme.content.hero.cta1}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── HERO — asymmetric, editorial ─────────────────────────────── */}
      <section className="relative min-h-screen flex items-end overflow-hidden px-8 pb-20 pt-28" style={{ backgroundColor: c.background }}>
        {/* Full-bleed cinematic background */}
        <GenerativePlaceholder
          colors={c}
          variant="hero"
          seed={42}
          keyword={theme.content.imageKeywords?.hero}
          className="absolute inset-0"
        />
        {/* Bottom gradient for text readability */}
        <div className="absolute bottom-0 left-0 w-full h-2/3 pointer-events-none"
          style={{ background: `linear-gradient(to top, ${c.background} 0%, ${c.background}cc 40%, transparent 100%)` }} />

        <div className="relative max-w-[1200px] mx-auto w-full grid grid-cols-12 gap-6">
          {/* Main headline area — takes 8 columns */}
          <div className="col-span-12 md:col-span-8 space-y-5">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(0) }}
              className="inline-flex items-center gap-1.5 text-[9px] font-bold tracking-[0.3em] uppercase"
              style={{ color: c.accent }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: c.accent }} />
              {theme.content.hero.badge}
            </motion.span>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur * 1.5, ease, delay: stagger(1) }}
              className="font-black leading-[0.9] tracking-[-0.03em]"
              style={{ fontFamily: hf, fontSize: "clamp(2.5rem, 6vw, 5.5rem)", color: c.foreground }}>
              <span>{typedText}</span>
              <span className="animate-pulse" style={{ color: c.primary }}>|</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(2) }}
              className="text-sm leading-[1.7] max-w-lg" style={{ color: alpha(c.foreground, 0.45) }}>
              {theme.content.hero.subheadline}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(3) }}
              className="flex items-center flex-wrap gap-3 pt-2">
              <button className="h-11 px-7 text-[10px] font-bold tracking-[0.15em] uppercase transition-all active:scale-[0.97]"
                style={{ backgroundColor: c.primary, color: c.background, borderRadius: r, boxShadow: shadow }}>
                {theme.content.hero.cta1}
              </button>
              <button className="h-11 px-7 text-[10px] font-bold tracking-[0.15em] uppercase border transition-all active:scale-[0.97]"
                style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}>
                {theme.content.hero.cta2}
              </button>
              <button className="h-11 px-5 text-[10px] font-bold tracking-[0.1em] uppercase transition-all"
                style={{ color: alpha(c.foreground, 0.4) }}>
                ↓ Resume
              </button>
            </motion.div>
          </div>

          {/* Stats — stacked vertically on right, not a horizontal row */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: dur, ease, delay: stagger(4) }}
            className="col-span-12 md:col-span-3 md:col-start-10 flex md:flex-col gap-6 md:gap-0 md:justify-end pb-2">
            {theme.content.hero.stats.map((s, i) => (
              <div key={i} className="md:py-4" style={{ borderTop: i > 0 ? `1px solid ${c.border}` : "none" }}>
                <p className="text-3xl font-black tracking-tight" style={{ color: c.foreground, fontFamily: hf }}>{s.value}</p>
                <p className="text-[9px] uppercase tracking-[0.2em] mt-0.5" style={{ color: alpha(c.foreground, 0.3) }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TECH STACK — horizontal ticker strip ──────────────────────── */}
      <section style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-[1200px] mx-auto px-8 py-6 flex items-center gap-8 overflow-x-auto scrollbar-none">
          <span className="text-[9px] tracking-[0.3em] uppercase font-bold flex-shrink-0" style={{ color: alpha(c.foreground, 0.2) }}>Stack</span>
          <div className="h-4 w-[1px] flex-shrink-0" style={{ backgroundColor: c.border }} />
          {(theme.content.techStack || []).map((tech, i) => (
            <motion.span key={tech} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
              className="flex items-center gap-1.5 text-xs font-bold whitespace-nowrap flex-shrink-0"
              style={{ color: alpha(c.foreground, 0.5) }}>
              <span className="text-sm">{TECH_ICONS[tech] || "◎"}</span>
              {tech}
            </motion.span>
          ))}
        </div>
      </section>

      {/* ── PROJECTS — alternating large/small, NOT a card grid ───── */}
      <section className="px-8 py-24" style={{ backgroundColor: c.background }}>
        <div className="max-w-[1200px] mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: dur, ease }}
            className="flex items-center justify-between mb-16">
            <p className="text-[10px] tracking-[0.4em] uppercase font-bold" style={{ color: alpha(c.foreground, 0.25) }}>Selected Work</p>
            <p className="text-[10px] tracking-[0.15em] uppercase cursor-pointer" style={{ color: alpha(c.foreground, 0.3) }}>View All →</p>
          </motion.div>

          <div className="space-y-16">
            {(theme.content.projects || []).map((project, i) => (
              <motion.div key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: dur * 1.3, ease }}
                className="group cursor-pointer"
              >
                {/* Project — wide image + details below */}
                <div className="relative overflow-hidden mb-5" style={{ borderRadius: r }}>
                  <div className="aspect-[16/7] relative">
                    <GenerativePlaceholder
                      colors={c}
                      variant={(["landscape", "abstract", "editorial"] as const)[i % 3]}
                      seed={i * 23 + 11}
                      keyword={theme.content.imageKeywords?.products?.[i]}
                      className="absolute inset-0"
                    />
                    {/* Floating project number */}
                    <div className="absolute top-6 left-6 z-10">
                      <span className="text-[10px] font-bold tracking-[0.3em]" style={{ color: alpha(c.foreground, 0.2) }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    {/* Metric badge */}
                    <div className="absolute bottom-6 right-6 z-10">
                      <span className="text-[9px] font-bold tracking-[0.15em] uppercase px-3 py-1.5"
                        style={{ backgroundColor: alpha(c.background, 0.75), color: c.foreground, backdropFilter: "blur(8px)", borderRadius: "4px" }}>
                        {project.metric}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-5">
                    <h3 className="text-lg font-bold tracking-tight group-hover:opacity-70 transition-opacity"
                      style={{ fontFamily: hf, color: c.foreground }}>{project.title}</h3>
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <p className="text-xs leading-[1.7]" style={{ color: alpha(c.foreground, 0.45) }}>{project.description}</p>
                  </div>
                  <div className="col-span-12 md:col-span-3 md:text-right">
                    <p className="text-[9px] tracking-[0.2em] uppercase" style={{ color: alpha(c.foreground, 0.3) }}>
                      {project.tech.join(" · ")}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES — horizontal strip with numbers, not cards ───── */}
      <section style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4">
          {(theme.content.services || []).slice(0, 4).map((s, i) => (
            <motion.div key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.08) }}
              className="px-8 py-10"
              style={{ borderRight: i < 3 ? `1px solid ${c.border}` : "none" }}>
              <p className="text-[9px] tracking-[0.3em] uppercase font-bold mb-3" style={{ color: c.primary }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-sm font-bold tracking-tight mb-1.5" style={{ fontFamily: hf }}>{s.title}</h3>
              <p className="text-[11px] leading-[1.7]" style={{ color: alpha(c.foreground, 0.4) }}>{s.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIAL — single large quote, editorial ──────────── */}
      {theme.content.testimonials?.length > 0 && (
        <section className="px-8 py-28" style={{ backgroundColor: c.background }}>
          <div className="max-w-[900px] mx-auto text-center">
            <AnimatePresence mode="wait">
              {theme.content.testimonials.map((t, i) =>
                i === activeTestimonial ? (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4, ease }}>
                    <blockquote className="font-medium leading-[1.35] tracking-[-0.01em] mb-8"
                      style={{ fontFamily: hf, color: alpha(c.foreground, 0.8), fontSize: "clamp(1.3rem, 2.5vw, 2rem)" }}>
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <p className="text-xs font-bold" style={{ color: c.foreground }}>{t.name}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: alpha(c.foreground, 0.35) }}>{t.role}, {t.company}</p>
                  </motion.div>
                ) : null
              )}
            </AnimatePresence>
            <div className="flex items-center justify-center gap-2 mt-8">
              {theme.content.testimonials.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)}
                  className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                  style={{ backgroundColor: i === activeTestimonial ? c.primary : alpha(c.foreground, 0.15) }} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CONTACT — asymmetric split ────────────────────────────── */}
      <section className="px-8 py-24" style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-12 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: dur, ease }}
            className="col-span-12 md:col-span-6 flex flex-col justify-center">
            <p className="text-[9px] tracking-[0.3em] uppercase font-bold mb-4" style={{ color: c.primary }}>Contact</p>
            <h2 className="font-black leading-[0.92] tracking-[-0.02em] mb-3"
              style={{ fontFamily: hf, fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>
              {theme.content.contact.headline}
            </h2>
            <p className="text-sm leading-[1.7] max-w-sm" style={{ color: alpha(c.foreground, 0.45) }}>
              {theme.content.contact.subheadline}
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: dur, ease, delay: 0.1 }}
            className="col-span-12 md:col-span-5 md:col-start-8 space-y-3">
            {["Your name", "your@email.com", "Project details..."].map((placeholder, i) => (
              <input key={i} placeholder={placeholder}
                className="w-full h-12 px-4 text-xs bg-transparent border outline-none transition-colors focus:border-white/20"
                style={{ borderColor: c.border, color: c.foreground, borderRadius: r }} />
            ))}
            <button className="w-full h-12 text-[10px] font-bold tracking-[0.15em] uppercase transition-all active:scale-[0.97]"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r, boxShadow: shadow }}>
              {theme.content.contact.cta} →
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <footer className="px-8 py-10" style={{ backgroundColor: c.background, borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded font-black text-[10px] flex items-center justify-center"
              style={{ backgroundColor: c.primary, color: c.background, fontFamily: hf }}>P</div>
            <span className="text-xs font-bold" style={{ color: alpha(c.foreground, 0.4) }}>{theme.name}</span>
          </div>
          <div className="flex gap-5">
            {["GitHub", "LinkedIn", "Twitter", "Email"].map(link => (
              <span key={link} className="text-[10px] cursor-pointer hover:opacity-80 transition-opacity" style={{ color: alpha(c.foreground, 0.25) }}>{link}</span>
            ))}
          </div>
          <span className="text-[9px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>{theme.motion.easing}</span>
        </div>
      </footer>
    </div>
  );
}
