"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function ProductLaunchTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const features = theme.content.features?.length ? theme.content.features : theme.content.services;

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV: Ultra-minimal ────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-8 h-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md" style={{ backgroundColor: c.primary }} />
          <span className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
        </div>
        <button className="text-[11px] font-bold px-4 py-1.5 transition-all active:scale-[0.97]"
          style={{ backgroundColor: c.primary, color: c.background, borderRadius: "9999px" }}>
          {theme.content.hero.cta1}
        </button>
      </motion.nav>

      {/* ── HERO: Single product focus ────────────────────────────────── */}
      <section className="px-8 py-20 md:py-28 text-center">
        <div className="max-w-2xl mx-auto">
          <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 mb-6 rounded-full border"
            style={{ color: c.primary, borderColor: c.border, backgroundColor: alpha(c.primary, 0.06) }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: c.primary }} />{theme.content.hero.badge}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black tracking-tight leading-[1.05]"
            style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
            {theme.content.hero.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
            className="mt-5 text-base leading-relaxed max-w-lg mx-auto" style={{ color: alpha(c.foreground, 0.55) }}>{theme.content.hero.subheadline}</motion.p>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(3) }}
            className="mt-8 flex items-center justify-center gap-3">
            <input type="email" placeholder="your@email.com" className="h-12 px-5 w-64 text-sm outline-none"
              style={{ backgroundColor: c.surface, border: `1px solid ${c.border}`, borderRadius: r, color: c.foreground }} />
            <button className="h-12 px-7 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
              {theme.content.hero.cta1}
            </button>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(4) }}
            className="mt-3 text-[10px]" style={{ color: alpha(c.foreground, 0.3) }}>Free forever · No credit card required</motion.p>
        </div>
      </section>

      {/* ── PRODUCT SCREENSHOT ────────────────────────────────────────── */}
      <motion.section initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: dur * 1.3, ease, delay: stagger(4) }} className="px-8 pb-16">
        <div className="max-w-4xl mx-auto overflow-hidden border" style={{ borderColor: c.border, borderRadius: r, boxShadow: `0 32px 80px ${alpha(c.background, 0.5)}` }}>
          <GenerativePlaceholder colors={c} variant="abstract" seed={77} keyword={theme.content.imageKeywords?.hero} className="w-full aspect-[16/9]" />
        </div>
      </motion.section>

      {/* ── SOCIAL PROOF ──────────────────────────────────────────────── */}
      <section className="px-8 py-10" style={{ borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-4xl mx-auto flex items-center justify-around flex-wrap gap-6">
          {theme.content.hero.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(i, 0.05) }} className="text-center">
              <span className="text-xl font-black block" style={{ color: c.primary }}>{s.value}</span>
              <span className="text-[10px] uppercase tracking-[0.12em]" style={{ color: alpha(c.foreground, 0.35) }}>{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURES: Alternating ─────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-4xl mx-auto space-y-16">
          {features.slice(0, 3).map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.08) }}
              className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <div className="flex-1">
                <span className="text-xl block mb-3" style={{ color: c.primary }}>{f.icon}</span>
                <h3 className="text-xl font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: alpha(c.foreground, 0.5) }}>{f.description}</p>
              </div>
              <div className="flex-1 overflow-hidden" style={{ borderRadius: r, aspectRatio: "16/10", backgroundColor: c.surface, border: `1px solid ${c.border}` }}>
                <GenerativePlaceholder colors={c} variant="abstract" seed={i * 37 + 11} keyword={theme.content.imageKeywords?.products?.[i] || f.title}
                  className="w-full h-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIAL ───────────────────────────────────────────────── */}
      {theme.content.testimonials?.[0] && (
        <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-12 h-12 rounded-full mx-auto mb-5 flex items-center justify-center text-lg font-bold"
              style={{ backgroundColor: alpha(c.primary, 0.1), color: c.primary }}>{theme.content.testimonials[0].name.charAt(0)}</div>
            <blockquote className="text-lg font-medium leading-relaxed tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>
              &ldquo;{theme.content.testimonials[0].quote}&rdquo;
            </blockquote>
            <p className="mt-4 text-xs" style={{ color: alpha(c.foreground, 0.4) }}>
              <strong style={{ color: alpha(c.foreground, 0.7) }}>{theme.content.testimonials[0].name}</strong> · {theme.content.testimonials[0].role}
            </p>
          </div>
        </section>
      )}

      {/* ── FINAL CTA ─────────────────────────────────────────────────── */}
      <section className="px-8 py-24" style={{ backgroundColor: c.background }}>
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.content.contact.headline}</h2>
          <p className="mt-3 text-sm" style={{ color: alpha(c.foreground, 0.5) }}>{theme.content.contact.subheadline}</p>
          <button className="mt-8 h-14 px-12 text-base font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
            {theme.content.contact.cta}
          </button>
        </div>
      </section>

      <footer className="px-8 py-6" style={{ borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: c.primary }} />
            <span className="text-xs font-bold" style={{ color: alpha(c.foreground, 0.3) }}>{theme.name}</span>
          </div>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
