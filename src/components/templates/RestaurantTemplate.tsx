"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function RestaurantTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const menuItems = theme.content.services || [];
  const dishes = theme.content.projects || [];

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV: Warm, understated ────────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur, ease }}
        className="w-full px-8 h-14 flex items-center justify-between"
        style={{ borderBottom: `1px solid ${c.border}` }}
      >
        <span className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: alpha(c.foreground, 0.4) }}>
          Menu
        </span>
        <span
          className="text-lg font-black tracking-tight"
          style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
        >
          {theme.name}
        </span>
        <button
          className="text-[11px] font-bold uppercase tracking-[0.15em] px-4 py-2 transition-all active:scale-[0.97]"
          style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}
        >
          Reserve
        </button>
      </motion.nav>

      {/* ── HERO: Full-bleed image + overlaid name ────────────────────── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur * 1.4, ease }}
        className="relative w-full overflow-hidden"
        style={{ height: "clamp(400px, 60vh, 640px)" }}
      >
        <GenerativePlaceholder
          colors={c}
          variant="hero"
          seed={55}
          keyword={theme.content.imageKeywords?.hero}
          className="absolute inset-0"
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to top, ${c.background} 0%, ${alpha(c.background, 0.3)} 50%, transparent 100%)` }}
        />
        <div className="absolute z-10 bottom-0 left-0 w-full p-8 md:p-12">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(1) }}
            className="text-[10px] font-bold uppercase tracking-[0.3em] block mb-3"
            style={{ color: c.primary }}
          >
            {theme.content.hero.badge}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(2) }}
            className="font-black tracking-tight leading-[0.92]"
            style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2.5rem, 6vw, 5rem)", color: c.foreground }}
          >
            {theme.content.hero.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: dur, ease, delay: stagger(3) }}
            className="mt-3 text-sm max-w-md"
            style={{ color: alpha(c.foreground, 0.6) }}
          >
            {theme.content.hero.subheadline}
          </motion.p>
        </div>
      </motion.section>

      {/* ── FEATURED DISHES: Image grid ───────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: c.primary }}>Signature</span>
              <h2 className="text-3xl font-black tracking-tight mt-1" style={{ fontFamily: theme.typography.headingFont }}>
                From Our Kitchen
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dishes.slice(0, 3).map((dish, i) => (
              <motion.div
                key={dish.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.08) }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden mb-3" style={{ borderRadius: r, aspectRatio: i === 0 ? "1/1" : "4/3" }}>
                  <GenerativePlaceholder
                    colors={c} variant="landscape" seed={i * 41 + 5}
                    keyword={theme.content.imageKeywords?.products?.[i] || dish.title}
                    className="w-full h-full group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <h3 className="text-base font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{dish.title}</h3>
                <p className="text-xs mt-1" style={{ color: alpha(c.foreground, 0.4) }}>{dish.description}</p>
                <span className="text-sm font-bold mt-1 block" style={{ color: c.primary }}>{dish.metric}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENU: Ruled list ──────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight text-center mb-10" style={{ fontFamily: theme.typography.headingFont }}>
            The Menu
          </h2>
          {menuItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.04) }}
              className="flex items-baseline justify-between py-4"
              style={{ borderBottom: `1px solid ${c.border}` }}
            >
              <div>
                <span className="text-base font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{item.title}</span>
                <span className="text-xs ml-3" style={{ color: alpha(c.foreground, 0.35) }}>{item.description}</span>
              </div>
              <span className="text-xs font-mono font-bold shrink-0 ml-4" style={{ color: c.primary }}>
                {item.icon}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── ATMOSPHERE: Full-bleed image ──────────────────────────────── */}
      <section className="relative w-full" style={{ height: "clamp(240px, 40vh, 400px)" }}>
        <GenerativePlaceholder
          colors={c} variant="landscape" seed={99}
          keyword={theme.content.imageKeywords?.atmosphere}
          className="absolute inset-0"
        />
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: alpha(c.background, 0.5) }}>
          <blockquote
            className="text-xl md:text-2xl font-black tracking-tight text-center px-8 max-w-2xl"
            style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
          >
            &ldquo;{theme.content.testimonials?.[0]?.quote || theme.content.contact.subheadline}&rdquo;
          </blockquote>
        </div>
      </section>

      {/* ── CTA + INFO: Reservation ──────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }} className="max-w-md mx-auto text-center">
          <h2 className="text-2xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.content.contact.headline}</h2>
          <p className="mt-2 text-sm" style={{ color: alpha(c.foreground, 0.45) }}>{theme.content.contact.subheadline}</p>
          <button className="mt-6 h-12 px-10 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
            {theme.content.contact.cta}
          </button>
        </motion.div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer className="px-8 py-6" style={{ borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-sm font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont, color: alpha(c.foreground, 0.3) }}>{theme.name}</span>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
