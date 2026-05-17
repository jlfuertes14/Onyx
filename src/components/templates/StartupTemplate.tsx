"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function StartupTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const shadow = theme.aesthetics.shadow;
  const glass = theme.aesthetics.glassmorphism;

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV: Floating pill, centered ──────────────────────────────── */}
      <div className="w-full flex justify-center pt-4 px-4 sticky top-4 z-50">
        <motion.nav
          initial={{ opacity: 0, y: -12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: dur, ease }}
          className="flex items-center gap-6 px-6 h-12"
          style={{
            backgroundColor: glass ? alpha(c.surface, 0.85) : c.surface,
            backdropFilter: "blur(20px) saturate(1.8)",
            borderRadius: "9999px",
            border: `1px solid ${c.border}`,
            boxShadow: `0 4px 24px ${alpha(c.background, 0.4)}`,
          }}
        >
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md" style={{ backgroundColor: c.primary }} />
            <span className="text-xs font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>
              {theme.name}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 text-[11px] font-medium" style={{ color: alpha(c.foreground, 0.5) }}>
            {["Features", "Pricing", "Docs"].map((item) => (
              <span key={item} className="cursor-pointer hover:opacity-100 transition-opacity opacity-60">{item}</span>
            ))}
          </div>
          <button
            className="text-[11px] font-bold px-4 py-1.5 ml-2 transition-all active:scale-[0.97]"
            style={{ backgroundColor: c.primary, color: c.background, borderRadius: "9999px" }}
          >
            {theme.content.hero.cta1}
          </button>
        </motion.nav>
      </div>

      {/* ── HERO: Centered + product screenshot ──────────────────────── */}
      <section className="px-6 pt-24 pb-16 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(0) }}
            className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 mb-6 rounded-full border"
            style={{ color: c.primary, borderColor: c.border, backgroundColor: alpha(c.primary, 0.06) }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: c.primary }} />
            {theme.content.hero.badge}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black tracking-tight leading-[1.05]"
            style={{
              fontFamily: theme.typography.headingFont,
              color: c.foreground,
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            }}
          >
            {theme.content.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(2) }}
            className="mt-5 text-base leading-relaxed max-w-xl mx-auto"
            style={{ color: alpha(c.foreground, 0.55) }}
          >
            {theme.content.hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(3) }}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <button
              className="h-11 px-7 text-sm font-bold tracking-tight transition-all active:scale-[0.97]"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r, boxShadow: shadow }}
            >
              {theme.content.hero.cta1}
            </button>
            <button
              className="h-11 px-7 text-sm font-bold tracking-tight border transition-all active:scale-[0.97]"
              style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}
            >
              {theme.content.hero.cta2} →
            </button>
          </motion.div>
        </div>

        {/* Product screenshot in browser chrome */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: dur * 1.4, ease, delay: stagger(4) }}
          className="max-w-4xl mx-auto mt-16"
        >
          <div
            className="overflow-hidden border"
            style={{ borderColor: c.border, borderRadius: r, boxShadow: `0 24px 80px ${alpha(c.background, 0.5)}` }}
          >
            <div className="px-4 py-2.5 flex items-center gap-2 border-b" style={{ backgroundColor: c.surface, borderColor: c.border }}>
              <div className="flex gap-1.5">
                {["#ff5f57", "#febc2e", "#28c840"].map((dot, i) => (
                  <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dot }} />
                ))}
              </div>
              <div
                className="flex-1 h-5 rounded mx-8"
                style={{ backgroundColor: alpha(c.foreground, 0.06) }}
              />
            </div>
            <GenerativePlaceholder
              colors={c}
              variant="abstract"
              seed={42}
              keyword={theme.content.imageKeywords?.hero}
              className="w-full aspect-[16/9]"
            />
          </div>
        </motion.div>
      </section>

      {/* ── TRUST BAR: Logo text strip ────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur, ease, delay: stagger(5) }}
        className="px-6 py-10 overflow-hidden"
        style={{ borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-center mb-5" style={{ color: alpha(c.foreground, 0.25) }}>
          Trusted by teams at
        </p>
        <div className="flex items-center justify-center gap-10 md:gap-16 flex-wrap">
          {(theme.content.techStack || ["Acme", "Globex", "Initech", "Umbrella", "Massive"]).map((name) => (
            <span
              key={name}
              className="text-sm font-bold tracking-tight opacity-20"
              style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
            >
              {name}
            </span>
          ))}
        </div>
      </motion.section>

      {/* ── BENTO GRID: Asymmetric features ──────────────────────────── */}
      <section className="px-6 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }} className="mb-10 text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: c.primary }}>
              Features
            </span>
            <h2
              className="text-3xl font-black tracking-tight mt-2"
              style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
            >
              Everything you need
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[180px]">
            {(theme.content.features?.length ? theme.content.features : theme.content.services)
              .slice(0, 6)
              .map((f, i) => {
                const isLarge = i === 0;
                const isMed = i === 3;
                return (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: dur, ease, delay: stagger(i, 0.06) }}
                    className={`relative overflow-hidden p-5 flex flex-col justify-end ${
                      isLarge ? "col-span-2 row-span-2" : isMed ? "col-span-2" : ""
                    }`}
                    style={{
                      backgroundColor: c.surface,
                      border: `1px solid ${c.border}`,
                      borderRadius: r,
                    }}
                  >
                    <div
                      className="absolute top-0 right-0 w-1/2 h-1/2 opacity-[0.04] pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 100% 0%, ${c.primary} 0%, transparent 70%)`,
                      }}
                    />
                    <div className="relative z-10">
                      <span
                        className="text-2xl mb-3 block"
                        style={{ color: c.primary }}
                      >
                        {f.icon}
                      </span>
                      <h3
                        className={`${isLarge ? "text-lg" : "text-sm"} font-bold tracking-tight`}
                        style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
                      >
                        {f.title}
                      </h3>
                      <p
                        className={`${isLarge ? "text-sm mt-2" : "text-xs mt-1"} leading-relaxed`}
                        style={{ color: alpha(c.foreground, 0.45) }}
                      >
                        {f.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL: Single featured ──────────────────────────────── */}
      {theme.content.testimonials?.[0] && (
        <section className="px-6 py-20" style={{ backgroundColor: c.surface }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease }}
            className="max-w-2xl mx-auto text-center"
          >
            <div
              className="w-12 h-12 rounded-full mx-auto mb-6 flex items-center justify-center text-lg font-bold"
              style={{ backgroundColor: alpha(c.primary, 0.1), color: c.primary }}
            >
              {theme.content.testimonials[0].name.charAt(0)}
            </div>
            <blockquote
              className="text-lg md:text-xl font-medium leading-relaxed tracking-tight"
              style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
            >
              &ldquo;{theme.content.testimonials[0].quote}&rdquo;
            </blockquote>
            <p className="mt-5 text-xs" style={{ color: alpha(c.foreground, 0.4) }}>
              <span className="font-bold" style={{ color: alpha(c.foreground, 0.7) }}>
                {theme.content.testimonials[0].name}
              </span>
              {" "}· {theme.content.testimonials[0].role}, {theme.content.testimonials[0].company}
            </p>
          </motion.div>
        </section>
      )}

      {/* ── CTA: Email capture, minimal ──────────────────────────────── */}
      <section className="px-6 py-24" style={{ backgroundColor: c.background }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, ease }}
          className="max-w-md mx-auto text-center"
        >
          <h2
            className="text-3xl font-black tracking-tight"
            style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
          >
            {theme.content.contact.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: alpha(c.foreground, 0.5) }}>
            {theme.content.contact.subheadline}
          </p>
          <div className="mt-8 flex gap-2">
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 h-11 px-4 text-sm outline-none transition-all"
              style={{
                backgroundColor: c.surface,
                border: `1px solid ${c.border}`,
                borderRadius: r,
                color: c.foreground,
              }}
            />
            <button
              className="h-11 px-6 text-sm font-bold tracking-tight shrink-0 transition-all active:scale-[0.97]"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}
            >
              {theme.content.contact.cta}
            </button>
          </div>
        </motion.div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer className="px-6 py-6 border-t" style={{ borderColor: c.border, backgroundColor: c.background }}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: c.primary }} />
            <span className="text-xs font-bold" style={{ color: alpha(c.foreground, 0.3) }}>{theme.name}</span>
          </div>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>
            © {new Date().getFullYear()}
          </span>
        </div>
      </footer>
    </div>
  );
}
