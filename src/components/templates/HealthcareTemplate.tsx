"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function HealthcareTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const services = theme.content.services || [];
  const testimonials = theme.content.testimonials || [];

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV ────────────────────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-8 h-14 flex items-center justify-between" style={{ borderBottom: `1px solid ${c.border}` }}>
        <span className="text-base font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
        <div className="hidden md:flex items-center gap-6">
          {["Services", "About", "Team", "Contact"].map((i) => (
            <span key={i} className="text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{i}</span>
          ))}
        </div>
        <button className="text-[11px] font-bold px-5 py-2 transition-all active:scale-[0.97]"
          style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>Book Appointment</button>
      </motion.nav>

      {/* ── HERO: Trust-first, calming ────────────────────────────────── */}
      <section className="px-8 py-20 md:py-28">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
              className="text-[10px] font-bold uppercase tracking-[0.25em] mb-4 block" style={{ color: c.primary }}>{theme.content.hero.badge}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
              className="font-black tracking-tight leading-[1.08]" style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              {theme.content.hero.headline}
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
              className="mt-4 text-base leading-relaxed" style={{ color: alpha(c.foreground, 0.55) }}>{theme.content.hero.subheadline}</motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(3) }} className="mt-8 flex gap-3">
              <button className="h-12 px-8 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
                {theme.content.hero.cta1}
              </button>
              <button className="h-12 px-8 text-sm font-bold border transition-all active:scale-[0.97]" style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}>
                {theme.content.hero.cta2}
              </button>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: dur * 1.2, ease }}
            className="relative overflow-hidden" style={{ borderRadius: r, aspectRatio: "4/3" }}>
            <GenerativePlaceholder colors={c} variant="landscape" seed={47} keyword={theme.content.imageKeywords?.hero} className="w-full h-full" />
          </motion.div>
        </div>
      </section>

      {/* ── TRUST BAR: Credentials ────────────────────────────────────── */}
      <section className="px-8 py-8" style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-5xl mx-auto flex items-center justify-around flex-wrap gap-6">
          {theme.content.hero.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(i, 0.05) }} className="text-center">
              <span className="text-xl font-black block" style={{ color: c.primary }}>{s.value}</span>
              <span className="text-[10px] uppercase tracking-[0.12em]" style={{ color: alpha(c.foreground, 0.35) }}>{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight text-center mb-10" style={{ fontFamily: theme.typography.headingFont }}>Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((svc, i) => (
              <motion.div key={svc.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.05) }}
                className="flex gap-4 p-5 group cursor-pointer transition-colors"
                style={{ backgroundColor: c.surface, border: `1px solid ${c.border}`, borderRadius: r }}>
                <span className="text-xl shrink-0 mt-0.5" style={{ color: c.primary }}>{svc.icon}</span>
                <div>
                  <h3 className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{svc.title}</h3>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: alpha(c.foreground, 0.45) }}>{svc.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ───────────────────────────────────────────────── */}
      {testimonials[0] && (
        <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="max-w-2xl mx-auto text-center">
            <div className="w-14 h-14 rounded-full mx-auto mb-6 flex items-center justify-center text-lg font-bold"
              style={{ backgroundColor: alpha(c.primary, 0.1), color: c.primary }}>{testimonials[0].name.charAt(0)}</div>
            <blockquote className="text-lg font-medium leading-relaxed tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>
              &ldquo;{testimonials[0].quote}&rdquo;
            </blockquote>
            <p className="mt-4 text-xs" style={{ color: alpha(c.foreground, 0.4) }}>
              <strong style={{ color: alpha(c.foreground, 0.7) }}>{testimonials[0].name}</strong> · {testimonials[0].role}
            </p>
          </motion.div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: alpha(c.primary, 0.04) }}>
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-2xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.content.contact.headline}</h2>
          <p className="mt-2 text-sm" style={{ color: alpha(c.foreground, 0.45) }}>{theme.content.contact.subheadline}</p>
          <button className="mt-6 h-12 px-10 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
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
