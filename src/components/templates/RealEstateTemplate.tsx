"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function RealEstateTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const listings = theme.content.projects || [];
  const features = theme.content.features?.length ? theme.content.features : theme.content.services;

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV ────────────────────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-8 h-14 flex items-center justify-between" style={{ borderBottom: `1px solid ${c.border}` }}>
        <span className="text-base font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
        <div className="hidden md:flex items-center gap-6">
          {["Listings", "Neighborhoods", "About", "Contact"].map((i) => (
            <span key={i} className="text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer opacity-40 hover:opacity-100 transition-opacity" style={{ color: c.foreground }}>{i}</span>
          ))}
        </div>
        <button className="text-[11px] font-bold uppercase tracking-[0.12em] px-5 py-2 transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
          {theme.content.hero.cta1}
        </button>
      </motion.nav>

      {/* ── HERO: Search-first ────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ height: "clamp(380px, 55vh, 560px)" }}>
        <GenerativePlaceholder colors={c} variant="hero" seed={21} keyword={theme.content.imageKeywords?.hero} className="absolute inset-0" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.background} 5%, ${alpha(c.background, 0.5)} 50%, ${alpha(c.background, 0.3)} 100%)` }} />
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
          <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
            className="text-[10px] font-bold uppercase tracking-[0.3em] mb-3" style={{ color: c.primary }}>{theme.content.hero.badge}</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="font-black tracking-tight leading-[1.05]" style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            {theme.content.hero.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
            className="mt-3 text-sm max-w-lg" style={{ color: alpha(c.foreground, 0.6) }}>{theme.content.hero.subheadline}</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(3) }}
            className="mt-8 flex gap-2 w-full max-w-lg">
            <input type="text" placeholder="Search by location, price, or type…" className="flex-1 h-12 px-5 text-sm outline-none"
              style={{ backgroundColor: c.surface, border: `1px solid ${c.border}`, borderRadius: r, color: c.foreground }} />
            <button className="h-12 px-6 text-sm font-bold shrink-0 transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>Search</button>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ROW ─────────────────────────────────────────────────── */}
      <section className="px-8 py-10" style={{ backgroundColor: c.surface, borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-5xl mx-auto flex items-center justify-around flex-wrap gap-6">
          {theme.content.hero.stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.06) }} className="text-center">
              <span className="text-2xl font-black tracking-tight block" style={{ fontFamily: theme.typography.headingFont, color: c.primary }}>{stat.value}</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.15em]" style={{ color: alpha(c.foreground, 0.4) }}>{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── LISTINGS: Property cards ──────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-2xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>Featured Properties</h2>
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer hidden md:block" style={{ color: alpha(c.foreground, 0.4) }}>View All →</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {listings.map((listing, i) => (
              <motion.div key={listing.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.07) }} className="group cursor-pointer">
                <div className="relative overflow-hidden mb-3" style={{ borderRadius: r, aspectRatio: "16/10" }}>
                  <GenerativePlaceholder colors={c} variant="landscape" seed={i * 31 + 9}
                    keyword={theme.content.imageKeywords?.products?.[i] || listing.title} className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500" />
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1"
                    style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>{listing.metric}</span>
                </div>
                <h3 className="text-base font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{listing.title}</h3>
                <p className="text-xs mt-1" style={{ color: alpha(c.foreground, 0.4) }}>{listing.description}</p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {listing.tech.map((t) => (
                    <span key={t} className="text-[10px] font-medium px-2 py-0.5" style={{ backgroundColor: alpha(c.primary, 0.08), color: c.primary, borderRadius: r }}>{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-black tracking-tight mb-10" style={{ fontFamily: theme.typography.headingFont }}>Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.slice(0, 3).map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.07) }}>
                <span className="text-2xl block mb-3" style={{ color: c.primary }}>{f.icon}</span>
                <h3 className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{f.title}</h3>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: alpha(c.foreground, 0.45) }}>{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-2xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.content.contact.headline}</h2>
          <p className="mt-2 text-sm" style={{ color: alpha(c.foreground, 0.45) }}>{theme.content.contact.subheadline}</p>
          <button className="mt-6 h-12 px-10 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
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
