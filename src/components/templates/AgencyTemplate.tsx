"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function AgencyTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV: Oversized brand, no logo box ─────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur, ease }}
        className="w-full"
        style={{ borderBottom: `1px solid ${c.border}` }}
      >
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <span
            className="text-xl font-black tracking-tight uppercase"
            style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
          >
            {theme.name}
          </span>
          <div className="hidden md:flex items-center gap-8">
            {["Work", "About", "Services", "Contact"].map((item) => (
              <span
                key={item}
                className="text-[11px] font-medium uppercase tracking-[0.15em] cursor-pointer opacity-40 hover:opacity-100 transition-opacity"
                style={{ color: c.foreground }}
              >
                {item}
              </span>
            ))}
          </div>
          <button
            className="text-[11px] font-bold uppercase tracking-[0.15em] px-5 py-2.5 transition-all active:scale-[0.97]"
            style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}
          >
            {theme.content.hero.cta1}
          </button>
        </div>
      </motion.nav>

      {/* ── HERO: Typography IS the design ─────────────────────────────── */}
      <section className="relative px-8 py-32 md:py-44 overflow-hidden">
        <GenerativePlaceholder
          colors={c}
          variant="hero"
          seed={77}
          keyword={theme.content.imageKeywords?.hero}
          className="absolute inset-0"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to bottom, ${c.background} 0%, ${alpha(c.background, 0.7)} 40%, ${c.background} 100%)`,
          }}
        />
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(0) }}
            className="mb-6"
          >
            <span
              className="text-[10px] font-bold uppercase tracking-[0.25em]"
              style={{ color: c.primary }}
            >
              {theme.content.hero.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur * 1.2, ease, delay: stagger(1) }}
            className="font-black leading-[0.88] tracking-tighter"
            style={{
              fontFamily: theme.typography.headingFont,
              color: c.foreground,
              fontSize: "clamp(3rem, 8vw, 7rem)",
            }}
          >
            {theme.content.hero.headline.split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i + 1, 0.08) }}
                className="inline-block mr-[0.25em]"
                style={i === 1 ? { color: c.primary } : undefined}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease, delay: stagger(4) }}
            className="mt-8 text-base leading-relaxed max-w-lg"
            style={{ color: alpha(c.foreground, 0.5), fontFamily: theme.typography.bodyFont }}
          >
            {theme.content.hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: dur, ease, delay: stagger(5) }}
            className="mt-10 flex gap-4"
          >
            <button
              className="h-12 px-8 text-sm font-bold tracking-tight transition-all active:scale-[0.97]"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}
            >
              {theme.content.hero.cta1}
            </button>
            <button
              className="h-12 px-8 text-sm font-bold tracking-tight border transition-all active:scale-[0.97]"
              style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}
            >
              {theme.content.hero.cta2}
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── REEL: Horizontal scroll project strip ──────────────────────── */}
      <section className="py-20" style={{ backgroundColor: c.surface }}>
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: c.primary }}>
                Selected Work
              </span>
              <h2
                className="text-3xl md:text-4xl font-black tracking-tight mt-2"
                style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
              >
                Recent Projects
              </h2>
            </div>
            <span
              className="text-[11px] font-medium uppercase tracking-[0.15em] cursor-pointer hidden md:block"
              style={{ color: alpha(c.foreground, 0.4) }}
            >
              View All →
            </span>
          </motion.div>
        </div>

        <div
          className="flex gap-5 overflow-x-auto px-8 pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {theme.content.projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.1) }}
              className="flex-shrink-0 snap-start group cursor-pointer"
              style={{ width: "clamp(280px, 36vw, 440px)" }}
            >
              <div
                className="relative overflow-hidden mb-4"
                style={{ borderRadius: r, aspectRatio: "4/3" }}
              >
                <GenerativePlaceholder
                  colors={c}
                  variant="landscape"
                  seed={i * 37 + 11}
                  keyword={theme.content.imageKeywords?.products?.[i]}
                  className="w-full h-full"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5"
                  style={{ background: `linear-gradient(to top, ${alpha(c.background, 0.9)}, transparent 60%)` }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-bold uppercase tracking-wider px-2 py-1"
                        style={{
                          backgroundColor: alpha(c.primary, 0.15),
                          color: c.primary,
                          borderRadius: r,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <h3
                className="text-base font-bold tracking-tight"
                style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
              >
                {proj.title}
              </h3>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: alpha(c.foreground, 0.45) }}>
                {proj.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SERVICES: Asymmetric 2-col, numbered list ──────────────────── */}
      <section className="px-8 py-24" style={{ backgroundColor: c.background }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, ease }}
            className="md:col-span-2"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: c.primary }}>
              Capabilities
            </span>
            <h2
              className="text-4xl md:text-5xl font-black tracking-tight mt-3 leading-[0.95]"
              style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
            >
              What we do
            </h2>
            <p className="mt-4 text-sm leading-relaxed max-w-xs" style={{ color: alpha(c.foreground, 0.45) }}>
              {theme.content.hero.subheadline}
            </p>
          </motion.div>

          <div className="md:col-span-3 space-y-0">
            {theme.content.services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.06) }}
                className="flex items-start gap-5 py-6 group cursor-pointer"
                style={{ borderBottom: `1px solid ${c.border}` }}
              >
                <span
                  className="text-[11px] font-mono font-bold mt-0.5 shrink-0"
                  style={{ color: alpha(c.foreground, 0.2), minWidth: "2ch" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3
                    className="text-lg font-bold tracking-tight group-hover:translate-x-1 transition-transform"
                    style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
                  >
                    {svc.title}
                  </h3>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: alpha(c.foreground, 0.4) }}>
                    {svc.description}
                  </p>
                </div>
                <span
                  className="ml-auto text-base opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                  style={{ color: c.primary }}
                >
                  →
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MANIFESTO: Full-bleed pull quote ───────────────────────────── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur * 1.5, ease }}
        className="px-8 py-28"
        style={{ backgroundColor: alpha(c.primary, 0.06) }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <blockquote
            className="font-black tracking-tight leading-[1.05]"
            style={{
              fontFamily: theme.typography.headingFont,
              color: c.foreground,
              fontSize: "clamp(1.5rem, 4vw, 3rem)",
            }}
          >
            &ldquo;{theme.content.testimonials?.[0]?.quote || theme.content.contact.subheadline}&rdquo;
          </blockquote>
          {theme.content.testimonials?.[0] && (
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.15em]" style={{ color: alpha(c.foreground, 0.35) }}>
              {theme.content.testimonials[0].name}, {theme.content.testimonials[0].role}
            </p>
          )}
        </div>
      </motion.section>

      {/* ── FOOTER: Minimal wide ──────────────────────────────────────── */}
      <footer className="px-8 py-8" style={{ borderTop: `1px solid ${c.border}`, backgroundColor: c.background }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span
            className="text-sm font-black uppercase tracking-tight"
            style={{ fontFamily: theme.typography.headingFont, color: alpha(c.foreground, 0.3) }}
          >
            {theme.name}
          </span>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>
            © {new Date().getFullYear()}
          </span>
        </div>
      </footer>
    </div>
  );
}
