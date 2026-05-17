"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";

interface Props { theme: DesignTheme; }

export default function CommunityTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const features = theme.content.features?.length ? theme.content.features : theme.content.services;

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV ────────────────────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-8 h-14 flex items-center justify-between" style={{ borderBottom: `1px solid ${c.border}` }}>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md" style={{ backgroundColor: c.primary }} />
          <span className="text-base font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {["Features", "Community", "Events", "Docs"].map((i) => (
            <span key={i} className="text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{i}</span>
          ))}
        </div>
        <button className="text-[11px] font-bold px-5 py-2 transition-all active:scale-[0.97]"
          style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>Join Community</button>
      </motion.nav>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="px-8 py-24 md:py-32 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 mb-6 rounded-full border"
            style={{ color: c.primary, borderColor: c.border, backgroundColor: alpha(c.primary, 0.06) }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: c.primary }} />{theme.content.hero.badge}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black tracking-tight leading-[1.05]"
            style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
            {theme.content.hero.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
            className="mt-5 text-base leading-relaxed max-w-xl mx-auto" style={{ color: alpha(c.foreground, 0.55) }}>{theme.content.hero.subheadline}</motion.p>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(3) }}
            className="mt-8 flex items-center justify-center gap-3">
            <button className="h-12 px-8 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
              {theme.content.hero.cta1}
            </button>
            <button className="h-12 px-8 text-sm font-bold border transition-all active:scale-[0.97]" style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}>
              {theme.content.hero.cta2}
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── MEMBER STATS ──────────────────────────────────────────────── */}
      <section className="px-8 py-10" style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-4xl mx-auto flex items-center justify-around flex-wrap gap-6">
          {theme.content.hero.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(i, 0.05) }} className="text-center">
              <span className="text-2xl font-black block" style={{ color: c.primary }}>{s.value}</span>
              <span className="text-[10px] uppercase tracking-[0.12em]" style={{ color: alpha(c.foreground, 0.35) }}>{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURES: Bento ───────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight text-center mb-10" style={{ fontFamily: theme.typography.headingFont }}>Why Join</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.slice(0, 6).map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.05) }}
                className={`p-5 ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
                style={{ backgroundColor: c.surface, border: `1px solid ${c.border}`, borderRadius: r }}>
                <span className="text-xl block mb-3" style={{ color: c.primary }}>{f.icon}</span>
                <h3 className={`${i === 0 ? "text-lg" : "text-sm"} font-bold tracking-tight`} style={{ fontFamily: theme.typography.headingFont }}>{f.title}</h3>
                <p className={`${i === 0 ? "text-sm mt-2" : "text-xs mt-1"} leading-relaxed`} style={{ color: alpha(c.foreground, 0.45) }}>{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACTIVITY FEED: Simulated ──────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight text-center mb-10" style={{ fontFamily: theme.typography.headingFont }}>Latest Activity</h2>
          {theme.content.projects.slice(0, 4).map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.04) }}
              className="flex items-start gap-4 py-4" style={{ borderBottom: `1px solid ${c.border}` }}>
              <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold mt-0.5"
                style={{ backgroundColor: alpha(c.primary, 0.1), color: c.primary }}>{item.title.charAt(0)}</div>
              <div>
                <h3 className="text-sm font-bold tracking-tight">{item.title}</h3>
                <p className="text-xs mt-0.5" style={{ color: alpha(c.foreground, 0.4) }}>{item.description}</p>
                <div className="flex gap-2 mt-1.5">
                  {item.tech.slice(0, 2).map((t) => (
                    <span key={t} className="text-[10px] font-medium px-2 py-0.5" style={{ backgroundColor: alpha(c.primary, 0.08), color: c.primary, borderRadius: r }}>{t}</span>
                  ))}
                </div>
              </div>
              <span className="text-[10px] font-mono shrink-0 ml-auto" style={{ color: alpha(c.foreground, 0.2) }}>{item.metric}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="px-8 py-24" style={{ backgroundColor: alpha(c.primary, 0.05) }}>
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
