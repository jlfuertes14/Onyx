"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function EventTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const speakers = theme.content.testimonials || [];
  const schedule = theme.content.services || [];

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV ────────────────────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-8 h-14 flex items-center justify-between" style={{ borderBottom: `1px solid ${c.border}` }}>
        <span className="text-base font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
        <div className="hidden md:flex items-center gap-6">
          {["Schedule", "Speakers", "Venue", "Tickets"].map((i) => (
            <span key={i} className="text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{i}</span>
          ))}
        </div>
        <button className="text-[11px] font-bold uppercase tracking-[0.12em] px-5 py-2 transition-all active:scale-[0.97]"
          style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>Get Tickets</button>
      </motion.nav>

      {/* ── HERO: Bold date + event name ──────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ height: "clamp(420px, 65vh, 640px)" }}>
        <GenerativePlaceholder colors={c} variant="hero" seed={88} keyword={theme.content.imageKeywords?.hero} className="absolute inset-0" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.background} 10%, ${alpha(c.background, 0.6)} 50%, ${alpha(c.background, 0.2)} 100%)` }} />
        <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: c.primary }} />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: c.primary }}>{theme.content.hero.badge}</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black tracking-tighter leading-[0.9]"
            style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2.5rem, 7vw, 5.5rem)", color: c.foreground }}>
            {theme.content.hero.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
            className="mt-4 text-base max-w-lg" style={{ color: alpha(c.foreground, 0.6) }}>{theme.content.hero.subheadline}</motion.p>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(3) }}
            className="mt-6 flex gap-3">
            <button className="h-12 px-8 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
              {theme.content.hero.cta1}
            </button>
            <button className="h-12 px-8 text-sm font-bold border transition-all active:scale-[0.97]" style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}>
              {theme.content.hero.cta2}
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── STATS: Countdown-style ────────────────────────────────────── */}
      <section className="px-8 py-10" style={{ backgroundColor: c.surface, borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-4xl mx-auto flex items-center justify-around flex-wrap gap-6">
          {theme.content.hero.stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.06) }} className="text-center">
              <span className="text-3xl font-black tracking-tight block" style={{ fontFamily: theme.typography.headingFont, color: c.primary }}>{stat.value}</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.15em]" style={{ color: alpha(c.foreground, 0.35) }}>{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SCHEDULE: Timeline list ───────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight mb-10 text-center" style={{ fontFamily: theme.typography.headingFont }}>Schedule</h2>
          {schedule.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.05) }}
              className="flex gap-5 py-5 group" style={{ borderBottom: `1px solid ${c.border}` }}>
              <div className="flex flex-col items-center shrink-0 pt-1" style={{ width: 32 }}>
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.primary }} />
                {i < schedule.length - 1 && <div className="w-px flex-1 mt-2" style={{ backgroundColor: c.border }} />}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] block mb-1" style={{ color: c.primary }}>{item.icon}</span>
                <h3 className="text-base font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{item.title}</h3>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: alpha(c.foreground, 0.4) }}>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SPEAKERS ──────────────────────────────────────────────────── */}
      {speakers.length > 0 && (
        <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-black tracking-tight mb-10 text-center" style={{ fontFamily: theme.typography.headingFont }}>Speakers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {speakers.map((s, i) => (
                <motion.div key={s.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: dur, ease, delay: stagger(i, 0.06) }} className="text-center">
                  <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-lg font-bold"
                    style={{ backgroundColor: alpha(c.primary, 0.1), color: c.primary }}>{s.name.charAt(0)}</div>
                  <h3 className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{s.name}</h3>
                  <p className="text-[10px] mt-0.5" style={{ color: alpha(c.foreground, 0.4) }}>{s.role}, {s.company}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="px-8 py-24" style={{ backgroundColor: alpha(c.primary, 0.06) }}>
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.content.contact.headline}</h2>
          <p className="mt-3 text-sm" style={{ color: alpha(c.foreground, 0.5) }}>{theme.content.contact.subheadline}</p>
          <button className="mt-8 h-12 px-10 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
            {theme.content.contact.cta}
          </button>
        </div>
      </section>

      <footer className="px-8 py-6" style={{ borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-sm font-black" style={{ fontFamily: theme.typography.headingFont, color: alpha(c.foreground, 0.3) }}>{theme.name}</span>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
