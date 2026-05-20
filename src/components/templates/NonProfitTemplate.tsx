"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme, useThemeStore } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function NonProfitTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const { currentPage } = useThemeStore();
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV ────────────────────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-8 h-14 flex items-center justify-between" style={{ borderBottom: `1px solid ${c.border}` }}>
        <span className="text-base font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
        <div className="hidden md:flex items-center gap-6">
          {["Mission", "Impact", "Programs", "Donate"].map((i) => (
            <span key={i} className="text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{i}</span>
          ))}
        </div>
        <button className="text-[11px] font-bold px-5 py-2 transition-all active:scale-[0.97]"
          style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>Donate Now</button>
      </motion.nav>

      {/* ── HERO: Mission-driven, full-bleed ──────────────────────────── */}
      <section className="relative overflow-hidden" style={{ height: "clamp(400px, 60vh, 600px)" }}>
        <GenerativePlaceholder colors={c} variant="hero" seed={31} keyword={theme.content.imageKeywords?.hero} className="absolute inset-0" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.background} 10%, ${alpha(c.background, 0.5)} 50%, ${alpha(c.background, 0.2)} 100%)` }} />
        <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12 max-w-3xl">
          <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="text-[10px] font-bold uppercase tracking-[0.25em] mb-3" style={{ color: c.primary }}>{theme.content.hero.badge}</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black tracking-tight leading-[1.05]"
            style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2rem, 5vw, 3.8rem)" }}>
            {theme.content.hero.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
            className="mt-4 text-base max-w-lg" style={{ color: alpha(c.foreground, 0.65) }}>{theme.content.hero.subheadline}</motion.p>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(3) }} className="mt-6 flex gap-3">
            <button className="h-12 px-8 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
              {theme.content.hero.cta1}
            </button>
            <button className="h-12 px-8 text-sm font-bold border transition-all active:scale-[0.97]" style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}>
              {theme.content.hero.cta2}
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── IMPACT STATS ──────────────────────────────────────────────── */}
      <section className="px-8 py-14" style={{ backgroundColor: alpha(c.primary, 0.05) }}>
        <div className="max-w-5xl mx-auto flex items-center justify-around flex-wrap gap-8">
          {theme.content.hero.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.06) }} className="text-center">
              <span className="text-3xl font-black tracking-tight block" style={{ fontFamily: theme.typography.headingFont, color: c.primary }}>{s.value}</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.15em]" style={{ color: alpha(c.foreground, 0.4) }}>{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOW YOU CAN HELP ────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: c.primary }}>Get Involved</span>
          <h2 className="text-2xl font-black tracking-tight mt-2 mb-10" style={{ fontFamily: theme.typography.headingFont }}>How You Can Help</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { title: "Donate", desc: "Support our cause financially to help us reach more people." },
              { title: "Volunteer", desc: "Give your time and skills to make a direct impact." },
              { title: "Share", desc: "Spread the word about our mission to your network." }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: dur, ease, delay: i * 0.1 }}
                className="p-6 rounded-xl border"
                style={{ backgroundColor: c.surface, borderColor: c.border, borderRadius: r }}
              >
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}>{item.title}</h3>
                <p className="text-sm leading-[1.7]" style={{ color: alpha(c.foreground, 0.5) }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ──────────────────────────────────────────────────── */}
      {currentPage !== "home" && (
        <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight text-center mb-10" style={{ fontFamily: theme.typography.headingFont }}>Our Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {theme.content.projects.slice(0, 3).map((prog, i) => (
              <motion.div key={prog.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.07) }} className="group cursor-pointer">
                <div className="relative overflow-hidden mb-4" style={{ borderRadius: r, aspectRatio: "16/10" }}>
                  <GenerativePlaceholder colors={c} variant="landscape" seed={i * 23 + 3}
                    keyword={theme.content.imageKeywords?.products?.[i] || prog.title} className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500" />
                </div>
                <h3 className="text-base font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{prog.title}</h3>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: alpha(c.foreground, 0.45) }}>{prog.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ── STORY QUOTE ───────────────────────────────────────────────── */}
      {theme.content.testimonials?.[0] && (
        <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="max-w-2xl mx-auto text-center">
            <blockquote className="text-lg md:text-xl font-medium leading-relaxed tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>
              &ldquo;{theme.content.testimonials[0].quote}&rdquo;
            </blockquote>
            <p className="mt-5 text-xs" style={{ color: alpha(c.foreground, 0.4) }}>
              <strong style={{ color: alpha(c.foreground, 0.7) }}>{theme.content.testimonials[0].name}</strong> · {theme.content.testimonials[0].role}
            </p>
          </motion.div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────── */}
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
          <span className="text-sm font-black" style={{ fontFamily: theme.typography.headingFont, color: alpha(c.foreground, 0.3) }}>{theme.name}</span>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
