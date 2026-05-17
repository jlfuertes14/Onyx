"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";

interface Props { theme: DesignTheme; }

export default function LegalTemplate({ theme }: Props) {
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
          {["Practice Areas", "Team", "Case Studies", "Contact"].map((i) => (
            <span key={i} className="text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{i}</span>
          ))}
        </div>
        <button className="text-[11px] font-bold px-5 py-2 transition-all active:scale-[0.97]"
          style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>Free Consultation</button>
      </motion.nav>

      {/* ── HERO: Authoritative, text-led ─────────────────────────────── */}
      <section className="px-8 py-24 md:py-32" style={{ borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-4xl mx-auto">
          <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="text-[10px] font-bold uppercase tracking-[0.25em] mb-4 block" style={{ color: c.primary }}>{theme.content.hero.badge}</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black tracking-tight leading-[1.05]"
            style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
            {theme.content.hero.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
            className="mt-5 text-base leading-relaxed max-w-2xl" style={{ color: alpha(c.foreground, 0.55) }}>{theme.content.hero.subheadline}</motion.p>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(3) }} className="mt-8 flex gap-3">
            <button className="h-12 px-8 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
              {theme.content.hero.cta1}
            </button>
            <button className="h-12 px-8 text-sm font-bold border transition-all active:scale-[0.97]" style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}>
              {theme.content.hero.cta2}
            </button>
          </motion.div>
          <div className="mt-12 flex gap-8 flex-wrap">
            {theme.content.hero.stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(i + 4, 0.06) }}>
                <span className="text-xl font-black block" style={{ color: c.primary }}>{s.value}</span>
                <span className="text-[10px] uppercase tracking-[0.12em]" style={{ color: alpha(c.foreground, 0.3) }}>{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRACTICE AREAS: Ruled list ────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight mb-10" style={{ fontFamily: theme.typography.headingFont }}>Practice Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {services.map((svc, i) => (
              <motion.div key={svc.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.04) }}
                className="flex items-start gap-4 py-5 group cursor-pointer" style={{ borderBottom: `1px solid ${c.border}` }}>
                <span className="text-base shrink-0 mt-0.5" style={{ color: c.primary }}>{svc.icon}</span>
                <div>
                  <h3 className="text-sm font-bold tracking-tight group-hover:translate-x-0.5 transition-transform"
                    style={{ fontFamily: theme.typography.headingFont }}>{svc.title}</h3>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: alpha(c.foreground, 0.4) }}>{svc.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CASE STUDIES ──────────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight mb-10" style={{ fontFamily: theme.typography.headingFont }}>Case Studies</h2>
          <div className="space-y-4">
            {theme.content.projects.map((proj, i) => (
              <motion.div key={proj.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.05) }}
                className="flex items-center justify-between p-5 group cursor-pointer"
                style={{ backgroundColor: c.background, border: `1px solid ${c.border}`, borderRadius: r }}>
                <div>
                  <h3 className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{proj.title}</h3>
                  <p className="text-xs mt-0.5" style={{ color: alpha(c.foreground, 0.4) }}>{proj.description}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <span className="text-sm font-black" style={{ color: c.primary }}>{proj.metric}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: c.primary }}>→</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────── */}
      {testimonials.length > 0 && (
        <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-black tracking-tight mb-10" style={{ fontFamily: theme.typography.headingFont }}>Client Testimonials</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((t, i) => (
                <motion.div key={t.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: dur, ease, delay: stagger(i, 0.06) }}
                  className="p-5" style={{ backgroundColor: c.surface, border: `1px solid ${c.border}`, borderRadius: r }}>
                  <p className="text-sm leading-relaxed" style={{ color: alpha(c.foreground, 0.6) }}>&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ backgroundColor: alpha(c.primary, 0.1), color: c.primary }}>{t.name.charAt(0)}</div>
                    <div>
                      <span className="text-xs font-bold block">{t.name}</span>
                      <span className="text-[10px]" style={{ color: alpha(c.foreground, 0.35) }}>{t.role}, {t.company}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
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
