"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function SaaSTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const [billingAnnual, setBillingAnnual] = useState(true);
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const shadow = theme.aesthetics.shadow;
  const glass = theme.aesthetics.glassmorphism;

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: dur, ease }}
        className="sticky top-0 z-50 w-full"
        style={{
          backgroundColor: glass ? `${c.background}e0` : c.background,
          backdropFilter: glass ? "blur(20px)" : "none",
          borderBottom: `1px solid ${c.border}`,
        }}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md" style={{ backgroundColor: c.primary }} />
            <span className="text-sm font-bold" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs font-medium">
            {["Features", "Pricing", "Docs", "Blog"].map(item => (
              <span key={item} className="cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{item}</span>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="text-xs font-bold px-4 py-2 border transition-all active:scale-95"
              style={{ borderColor: c.border, color: c.foreground, borderRadius: r }}>
              Sign in
            </button>
            <button className="text-xs font-bold px-4 py-2 transition-all active:scale-95"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r, boxShadow: shadow }}>
              {theme.content.hero.cta1}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36 text-center" style={{ backgroundColor: c.background }}>
        {/* Full-bleed cinematic hero background */}
        <GenerativePlaceholder
          colors={c}
          variant="hero"
          seed={42}
          keyword={theme.content.imageKeywords?.hero}
          className="absolute inset-0"
        />
        {/* Radial gradient vignette for centered text readability */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 50% 50%, ${c.background}dd 0%, ${c.background}66 50%, transparent 100%)` }} />
        <div className="absolute bottom-0 left-0 w-full h-1/3 pointer-events-none"
          style={{ background: `linear-gradient(to top, ${c.background}, transparent)` }} />
        <div className="relative max-w-3xl mx-auto space-y-6">
          <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(0) }}
            className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1.5 rounded-full border"
            style={{ color: c.primary, borderColor: alpha(c.primary, 0.3), backgroundColor: alpha(c.primary, 0.08) }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: c.primary }} />
            {theme.content.hero.badge}
          </motion.span>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(1) }}
            style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 0.92, fontWeight: 900 }}>
            {theme.content.hero.headline.split(" ").map((word, i) =>
              i % 3 === 1 ? <span key={i} style={{ color: c.primary }}>{word} </span> : `${word} `
            )}
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(2) }}
            className="text-base md:text-lg leading-relaxed max-w-xl mx-auto"
            style={{ color: alpha(c.foreground, 0.55) }}>
            {theme.content.hero.subheadline}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(3) }}
            className="flex items-center justify-center flex-wrap gap-3">
            <button className="h-12 px-8 text-sm font-bold transition-all active:scale-[0.97]"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r, boxShadow: shadow }}>
              {theme.content.hero.cta1} — Free Forever
            </button>
            <button className="h-12 px-8 text-sm font-bold border transition-all active:scale-[0.97]"
              style={{ borderColor: c.border, color: alpha(c.foreground, 0.8), borderRadius: r }}>
              {theme.content.hero.cta2}
            </button>
          </motion.div>

          {/* Social proof row */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: dur, ease, delay: stagger(4) }}
            className="flex items-center justify-center gap-6 pt-4">
            {theme.content.hero.stats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-black" style={{ color: c.foreground, fontFamily: theme.typography.headingFont }}>{s.value}</p>
                <p className="text-[10px] uppercase tracking-widest" style={{ color: alpha(c.foreground, 0.35) }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────────────────────────── */}
      <section className="px-6 py-20" style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-2">
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: c.primary }}>Features</p>
            <h2 className="text-3xl font-black tracking-tight" style={{ color: c.foreground, fontFamily: theme.typography.headingFont }}>
              Built for speed. Designed for scale.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {(theme.content.features?.length ? theme.content.features : theme.content.services).slice(0, 6).map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.06) }}
                whileHover={{ scale: 1.02, transition: { duration: 0.12 } }}
                className="p-6 rounded-2xl border"
                style={{ backgroundColor: c.background, borderColor: c.border, borderRadius: r }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3"
                  style={{ backgroundColor: alpha(c.primary, 0.1), color: c.primary }}>{f.icon}</div>
                <h3 className="text-sm font-bold mb-1" style={{ color: c.foreground, fontFamily: theme.typography.headingFont }}>{f.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: alpha(c.foreground, 0.5) }}>{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ─────────────────────────────────────────────────────── */}
      <section className="px-6 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: c.primary }}>Pricing</p>
            <h2 className="text-3xl font-black tracking-tight" style={{ color: c.foreground, fontFamily: theme.typography.headingFont }}>
              Simple, transparent pricing.
            </h2>
            {/* Billing toggle */}
            <div className="flex items-center justify-center gap-3">
              <span className="text-xs font-medium" style={{ color: billingAnnual ? alpha(c.foreground, 0.4) : c.foreground }}>Monthly</span>
              <button onClick={() => setBillingAnnual(p => !p)}
                className="w-10 h-5 rounded-full relative transition-colors"
                style={{ backgroundColor: billingAnnual ? c.primary : alpha(c.foreground, 0.15) }}>
                <motion.div className="absolute top-0.5 w-4 h-4 rounded-full bg-white"
                  animate={{ left: billingAnnual ? "calc(100% - 18px)" : "2px" }}
                  transition={{ duration: 0.2, ease }} />
              </button>
              <span className="text-xs font-medium flex items-center gap-1.5"
                style={{ color: billingAnnual ? c.foreground : alpha(c.foreground, 0.4) }}>
                Annual
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: alpha(c.accent, 0.15), color: c.accent }}>Save 20%</span>
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {(theme.content.pricing || []).map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.1) }}
                className="relative p-6 rounded-2xl border flex flex-col"
                style={{
                  backgroundColor: plan.highlighted ? alpha(c.primary, 0.06) : c.surface,
                  borderColor: plan.highlighted ? c.primary : c.border,
                  borderRadius: r,
                  boxShadow: plan.highlighted ? shadow : "none",
                }}>
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: c.primary, color: c.background }}>Most Popular</div>
                )}
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: alpha(c.foreground, 0.5) }}>{plan.name}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black" style={{ color: c.foreground, fontFamily: theme.typography.headingFont }}>{plan.price}</span>
                    <span className="text-sm" style={{ color: alpha(c.foreground, 0.4) }}>{plan.period}</span>
                  </div>
                  <p className="text-xs mt-1" style={{ color: alpha(c.foreground, 0.4) }}>{plan.description}</p>
                </div>

                <ul className="space-y-2 flex-1 mb-5">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs" style={{ color: alpha(c.foreground, 0.7) }}>
                      <span style={{ color: c.primary }}>✓</span> {f}
                    </li>
                  ))}
                </ul>

                <button className="w-full h-10 text-sm font-bold transition-all active:scale-[0.97]"
                  style={{
                    backgroundColor: plan.highlighted ? c.primary : "transparent",
                    color: plan.highlighted ? c.background : c.foreground,
                    borderRadius: r,
                    border: plan.highlighted ? "none" : `1px solid ${c.border}`,
                  }}>
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────────────────── */}
      <section className="px-6 py-20" style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="relative overflow-hidden rounded-3xl p-12 border"
            style={{ backgroundColor: c.background, borderColor: c.border, borderRadius: r }}>
            <div className="absolute inset-0 opacity-10 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at 50% 0%, ${c.primary} 0%, transparent 70%)` }} />
            <div className="relative space-y-5">
              <h2 className="text-4xl font-black tracking-tight" style={{ color: c.foreground, fontFamily: theme.typography.headingFont }}>
                {theme.content.contact.headline}
              </h2>
              <p className="text-sm" style={{ color: alpha(c.foreground, 0.55) }}>{theme.content.contact.subheadline}</p>
              <button className="h-12 px-10 text-sm font-bold transition-all active:scale-[0.97]"
                style={{ backgroundColor: c.primary, color: c.background, borderRadius: r, boxShadow: shadow }}>
                {theme.content.contact.cta} →
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer className="px-6 py-8 border-t" style={{ backgroundColor: c.background, borderColor: c.border }}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: c.primary }} />
            <span className="text-xs font-bold" style={{ color: alpha(c.foreground, 0.4) }}>{theme.name}</span>
          </div>
          <span className="text-[9px] font-mono" style={{ color: alpha(c.foreground, 0.2) }}>{theme.motion.easing}</span>
        </div>
      </footer>
    </div>
  );
}
