"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function PhotographyTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const works = theme.content.projects || [];

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV: Minimal chrome ───────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-8 h-12 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: alpha(c.foreground, 0.4) }}>
          {theme.content.hero.badge}
        </span>
        <span className="text-base font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
        <span className="text-xs font-medium uppercase tracking-[0.2em] cursor-pointer" style={{ color: alpha(c.foreground, 0.4) }}>
          Contact
        </span>
      </motion.nav>

      {/* ── HERO: Full-bleed single image ─────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur * 1.5, ease }}
        className="relative w-full overflow-hidden"
        style={{ height: "clamp(400px, 75vh, 720px)" }}
      >
        <GenerativePlaceholder colors={c} variant="hero" seed={17} keyword={theme.content.imageKeywords?.hero} className="absolute inset-0" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.background} 0%, transparent 40%)` }} />
        <div className="absolute z-10 bottom-0 left-0 w-full p-8 md:p-12">
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black tracking-tighter leading-[0.92]"
            style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2rem, 5vw, 4rem)", color: c.foreground }}>
            {theme.content.hero.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
            className="mt-3 text-sm max-w-md" style={{ color: alpha(c.foreground, 0.55) }}>{theme.content.hero.subheadline}</motion.p>
        </div>
      </motion.section>

      {/* ── GALLERY: Masonry grid ─────────────────────────────────────── */}
      <section className="px-4 md:px-8 py-16" style={{ backgroundColor: c.background }}>
        <div className="max-w-6xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-4">
          {works.map((work, i) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.06) }}
              className="break-inside-avoid mb-4 group cursor-pointer"
            >
              <div
                className="relative overflow-hidden"
                style={{ borderRadius: r, aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "1/1" : "4/3" }}
              >
                <GenerativePlaceholder
                  colors={c}
                  variant={i % 2 === 0 ? "portrait" : "landscape"}
                  seed={i * 19 + 3}
                  keyword={theme.content.imageKeywords?.products?.[i] || work.title}
                  className="w-full h-full group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                  style={{ background: `linear-gradient(to top, ${alpha(c.background, 0.85)}, transparent 60%)` }}>
                  <div>
                    <h3 className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}>{work.title}</h3>
                    <p className="text-[10px] mt-0.5" style={{ color: alpha(c.foreground, 0.5) }}>{work.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── ABOUT: Minimal bio ────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="text-2xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>About</motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="mt-4 text-sm leading-relaxed" style={{ color: alpha(c.foreground, 0.55) }}>{theme.content.contact.subheadline}</motion.p>
          {theme.content.hero.stats.length > 0 && (
            <div className="mt-8 flex items-center justify-center gap-10">
              {theme.content.hero.stats.slice(0, 3).map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(i + 2, 0.06) }}>
                  <span className="text-lg font-black block" style={{ color: c.primary }}>{s.value}</span>
                  <span className="text-[10px] uppercase tracking-[0.12em]" style={{ color: alpha(c.foreground, 0.35) }}>{s.label}</span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CONTACT ───────────────────────────────────────────────────── */}
      <section className="px-8 py-16" style={{ backgroundColor: c.background }}>
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.content.contact.headline}</h2>
          <p className="mt-2 text-sm" style={{ color: alpha(c.foreground, 0.45) }}>{theme.content.contact.subheadline}</p>
          <button className="mt-6 h-11 px-8 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
            {theme.content.contact.cta}
          </button>
        </div>
      </section>

      <footer className="px-8 py-6" style={{ borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-sm font-black" style={{ fontFamily: theme.typography.headingFont, color: alpha(c.foreground, 0.3) }}>{theme.name}</span>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
