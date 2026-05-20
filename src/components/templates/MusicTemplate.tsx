"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function MusicTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const tracks = theme.content.projects || [];
  const events = theme.content.services || [];

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV: Dark, minimal ────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-8 h-14 flex items-center justify-between">
        <span className="text-lg font-black tracking-tighter uppercase" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
        <div className="hidden md:flex items-center gap-6">
          {["Music", "Tour", "About", "Merch"].map((i) => (
            <span key={i} className="text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{i}</span>
          ))}
        </div>
        <button className="text-[11px] font-bold uppercase tracking-[0.12em] px-5 py-2 transition-all active:scale-[0.97]"
          style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>Listen Now</button>
      </motion.nav>

      {/* ── HERO: Full-bleed, dramatic ────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ height: "clamp(450px, 70vh, 700px)" }}>
        <GenerativePlaceholder colors={c} variant="hero" seed={13} keyword={theme.content.imageKeywords?.hero} className="absolute inset-0" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.background} 5%, ${alpha(c.background, 0.4)} 40%, ${alpha(c.background, 0.1)} 100%)` }} />
        <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12">
          <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="text-[10px] font-bold uppercase tracking-[0.3em] mb-3" style={{ color: c.primary }}>{theme.content.hero.badge}</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black tracking-tighter leading-[0.88] uppercase"
            style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(3rem, 8vw, 6rem)", color: c.foreground }}>
            {theme.content.hero.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
            className="mt-4 text-sm max-w-md" style={{ color: alpha(c.foreground, 0.55) }}>{theme.content.hero.subheadline}</motion.p>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(3) }} className="mt-6 flex gap-3">
            <button className="h-12 px-8 text-sm font-bold uppercase tracking-wide transition-all active:scale-[0.97]"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>{theme.content.hero.cta1}</button>
            <button className="h-12 px-8 text-sm font-bold uppercase tracking-wide border transition-all active:scale-[0.97]"
              style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}>{theme.content.hero.cta2}</button>
          </motion.div>
        </div>
      </section>

      {/* ── LATEST RELEASE: Media player style ────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-8" style={{ color: alpha(c.foreground, 0.3) }}>Latest Release</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
            <div className="md:col-span-2">
              <div className="relative overflow-hidden" style={{ borderRadius: r, aspectRatio: "1/1" }}>
                <GenerativePlaceholder colors={c} variant="abstract" seed={44} keyword={theme.content.imageKeywords?.products?.[0] || tracks[0]?.title}
                  className="w-full h-full" />
              </div>
            </div>
            <div className="md:col-span-3">
              <h3 className="text-2xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>
                {tracks[0]?.title || theme.name}
              </h3>
              <p className="mt-2 text-sm" style={{ color: alpha(c.foreground, 0.5) }}>{tracks[0]?.description || theme.content.hero.subheadline}</p>
              <div className="mt-6 space-y-0">
                {tracks.map((track, i) => (
                  <motion.div key={track.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: dur, ease, delay: stagger(i, 0.04) }}
                    className="flex items-center gap-4 py-3 group cursor-pointer" style={{ borderBottom: `1px solid ${c.border}` }}>
                    <span className="text-[11px] font-mono w-6 text-right shrink-0" style={{ color: alpha(c.foreground, 0.2) }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: c.primary }}>
                      <span className="text-[10px] font-bold" style={{ color: c.background }}>▶</span>
                    </div>
                    <span className="text-sm font-medium flex-1 truncate group-hover:translate-x-1 transition-transform">{track.title}</span>
                    <span className="text-[10px] font-mono shrink-0" style={{ color: alpha(c.foreground, 0.25) }}>{track.metric}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TOUR / EVENTS ─────────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight mb-10" style={{ fontFamily: theme.typography.headingFont }}>Tour Dates</h2>
          {events.map((evt, i) => (
            <motion.div key={evt.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.04) }}
              className="flex items-center justify-between py-5 group" style={{ borderBottom: `1px solid ${c.border}` }}>
              <div className="flex items-center gap-5">
                <span className="text-sm font-mono font-bold shrink-0" style={{ color: c.primary }}>{evt.icon}</span>
                <div>
                  <h3 className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{evt.title}</h3>
                  <p className="text-[10px] mt-0.5" style={{ color: alpha(c.foreground, 0.4) }}>{evt.description}</p>
                </div>
              </div>
              <button className="text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity"
                style={{ border: `1px solid ${c.border}`, borderRadius: r, color: c.foreground }}>Tickets</button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="px-8 py-24" style={{ backgroundColor: c.background }}>
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-black tracking-tighter uppercase" style={{ fontFamily: theme.typography.headingFont }}>{theme.content.contact.headline}</h2>
          <p className="mt-3 text-sm" style={{ color: alpha(c.foreground, 0.5) }}>{theme.content.contact.subheadline}</p>
          <div className="mt-6 flex gap-2 max-w-sm mx-auto">
            <input type="email" placeholder="your@email.com" className="flex-1 h-11 px-4 text-sm outline-none"
              style={{ backgroundColor: c.surface, border: `1px solid ${c.border}`, borderRadius: r, color: c.foreground }} />
            <button className="h-11 px-5 text-sm font-bold shrink-0 transition-all active:scale-[0.97]"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>{theme.content.contact.cta}</button>
          </div>
        </div>
      </section>

      <footer className="px-8 py-6" style={{ borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-sm font-black uppercase tracking-tighter" style={{ fontFamily: theme.typography.headingFont, color: alpha(c.foreground, 0.3) }}>{theme.name}</span>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
