"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props {
  theme: DesignTheme;
}

function Nav({ theme, ease }: { theme: DesignTheme; ease: [number, number, number, number] }) {
  const bg = theme.aesthetics.glassmorphism
    ? `${theme.colors.background}cc`
    : theme.colors.background;

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: theme.motion.duration.standard / 1000, ease }}
      style={{
        backgroundColor: bg,
        backdropFilter: theme.aesthetics.glassmorphism ? "blur(16px)" : "none",
        borderBottom: `1px solid ${theme.colors.border}`,
      }}
      className="sticky top-0 z-50 w-full"
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg" style={{ backgroundColor: theme.colors.primary }} />
          <span className="text-sm font-bold tracking-tight" style={{ color: theme.colors.foreground, fontFamily: theme.typography.headingFont }}>
            {theme.name}
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {["Features", "Pricing", "About", "Blog"].map((item) => (
            <span key={item} className="text-xs font-medium cursor-pointer opacity-50 hover:opacity-100 transition-opacity" style={{ color: theme.colors.foreground, fontFamily: theme.typography.bodyFont }}>
              {item}
            </span>
          ))}
        </div>
        <button
          className="text-xs font-bold px-4 py-2 transition-all active:scale-95"
          style={{ backgroundColor: theme.colors.primary, color: theme.colors.background, borderRadius: theme.aesthetics.radius }}
        >
          {theme.content.hero.cta1}
        </button>
      </div>
    </motion.nav>
  );
}

function HeroSection({ theme, ease }: { theme: DesignTheme; ease: [number, number, number, number] }) {
  const dur = theme.motion.duration.standard / 1000;
  return (
    <section className="relative overflow-hidden px-6 py-28 md:py-36" style={{ backgroundColor: theme.colors.background }}>
      {/* Full-bleed cinematic hero background */}
      <GenerativePlaceholder
        colors={theme.colors}
        variant="hero"
        seed={42}
        keyword={theme.content.imageKeywords?.hero}
        className="absolute inset-0"
      />
      {/* Gradient overlays for text readability */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: `linear-gradient(to right, ${theme.colors.background}ee 0%, ${theme.colors.background}88 50%, transparent 100%)` }} />
      <div className="absolute bottom-0 left-0 w-full h-1/3 pointer-events-none"
        style={{ background: `linear-gradient(to top, ${theme.colors.background}, transparent)` }} />
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center z-10">
        <div className="space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(0) }}
            className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border"
            style={{ color: theme.colors.primary, borderColor: theme.colors.border, backgroundColor: alpha(theme.colors.primary, 0.08) }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: theme.colors.primary }} />
            {theme.content.hero.badge}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black leading-[0.95] tracking-tight"
            style={{ fontFamily: theme.typography.headingFont, color: theme.colors.foreground, fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            {theme.content.hero.headline.split(" ").map((word, i) =>
              i === 1 || i === 2 ? <span key={i} style={{ color: theme.colors.primary }}>{word} </span> : `${word} `
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(2) }}
            className="text-base leading-relaxed max-w-md"
            style={{ fontFamily: theme.typography.bodyFont, color: alpha(theme.colors.foreground, 0.6) }}
          >
            {theme.content.hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(3) }}
            className="flex flex-wrap items-center gap-3"
          >
            <button className="h-11 px-7 text-sm font-bold tracking-tight transition-all active:scale-[0.97]"
              style={{ backgroundColor: theme.colors.primary, color: theme.colors.background, borderRadius: theme.aesthetics.radius, boxShadow: theme.aesthetics.shadow }}>
              {theme.content.hero.cta1}
            </button>
            <button className="h-11 px-7 text-sm font-bold tracking-tight border transition-all active:scale-[0.97]"
              style={{ borderColor: theme.colors.border, color: alpha(theme.colors.foreground, 0.8), borderRadius: theme.aesthetics.radius }}>
              {theme.content.hero.cta2} →
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(4) }}
            className="flex items-center gap-6 pt-2">
            {theme.content.hero.stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-black" style={{ color: theme.colors.foreground, fontFamily: theme.typography.headingFont }}>{s.value}</p>
                <p className="text-[10px] uppercase tracking-widest" style={{ color: alpha(theme.colors.foreground, 0.4), fontFamily: theme.typography.bodyFont }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Hero visual */}
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: dur * 1.2, ease, delay: stagger(2) }}>
          <div className="relative rounded-2xl overflow-hidden border"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, boxShadow: theme.aesthetics.shadow }}>
            <div className="p-3 border-b flex items-center gap-2" style={{ borderColor: theme.colors.border }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
                <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c }} />
              ))}
              <div className="flex-1 h-4 rounded ml-2" style={{ backgroundColor: theme.colors.border }} />
            </div>
            <GenerativePlaceholder
              colors={theme.colors}
              variant="abstract"
              seed={99}
              className="w-full aspect-[16/10]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesGrid({ theme, ease }: { theme: DesignTheme; ease: [number, number, number, number] }) {
  const dur = theme.motion.duration.standard / 1000;
  const features = theme.content.features?.length ? theme.content.features : theme.content.services;
  return (
    <section className="px-6 py-20" style={{ backgroundColor: theme.colors.background }}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }} className="mb-12 space-y-2">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: theme.colors.primary }}>{theme.content.hero.badge}</p>
          <h2 className="text-3xl font-black tracking-tight" style={{ color: theme.colors.foreground, fontFamily: theme.typography.headingFont }}>Everything you need to ship</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {features.slice(0, 6).map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.06) }}
              className="p-6 rounded-2xl border"
              style={{ backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.aesthetics.radius }}
              whileHover={{ scale: 1.02, transition: { duration: 0.15 } }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold mb-3" style={{ backgroundColor: alpha(theme.colors.primary, 0.12), color: theme.colors.primary }}>
                {f.icon}
              </div>
              <h3 className="text-sm font-bold tracking-tight mb-1" style={{ color: theme.colors.foreground, fontFamily: theme.typography.headingFont }}>{f.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: alpha(theme.colors.foreground, 0.5), fontFamily: theme.typography.bodyFont }}>{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection({ theme, ease }: { theme: DesignTheme; ease: [number, number, number, number] }) {
  const dur = theme.motion.duration.standard / 1000;
  return (
    <section className="px-6 py-20" style={{ backgroundColor: theme.colors.background }}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
          className="relative overflow-hidden rounded-3xl p-12 text-center border"
          style={{ backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.aesthetics.radius }}>
          <div className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ background: `radial-gradient(ellipse at 50% 0%, ${theme.colors.primary} 0%, transparent 70%)` }} />
          <div className="relative z-10 space-y-5 max-w-lg mx-auto">
            <h2 className="text-4xl font-black tracking-tight" style={{ color: theme.colors.foreground, fontFamily: theme.typography.headingFont }}>
              {theme.content.contact.headline}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: alpha(theme.colors.foreground, 0.6), fontFamily: theme.typography.bodyFont }}>
              {theme.content.contact.subheadline}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button className="h-11 px-8 text-sm font-bold transition-all active:scale-[0.97]"
                style={{ backgroundColor: theme.colors.primary, color: theme.colors.background, borderRadius: theme.aesthetics.radius, boxShadow: theme.aesthetics.shadow }}>
                {theme.content.contact.cta}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer({ theme }: { theme: DesignTheme }) {
  return (
    <footer className="px-6 py-8 border-t" style={{ backgroundColor: theme.colors.background, borderColor: theme.colors.border }}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.colors.primary }} />
          <span className="text-xs font-bold" style={{ color: alpha(theme.colors.foreground, 0.4), fontFamily: theme.typography.bodyFont }}>{theme.name}</span>
        </div>
        <span className="text-[10px] font-mono" style={{ color: alpha(theme.colors.foreground, 0.2) }}>{theme.motion.easing}</span>
      </div>
    </footer>
  );
}

export default function GenericTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  return (
    <div style={{ backgroundColor: theme.colors.background, color: theme.colors.foreground, minHeight: "100%" }}>
      <Nav theme={theme} ease={ease} />
      <HeroSection theme={theme} ease={ease} />
      <FeaturesGrid theme={theme} ease={ease} />
      <CtaSection theme={theme} ease={ease} />
      <Footer theme={theme} />
    </div>
  );
}
