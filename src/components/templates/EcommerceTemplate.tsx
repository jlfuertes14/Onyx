"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function EcommerceTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const shadow = theme.aesthetics.shadow;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: bf }}>

      {/* ── NAV — ultra minimal, fashion-tier ────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className="fixed top-0 left-0 right-0 z-50 mix-blend-difference"
      >
        <div className="max-w-[1400px] mx-auto px-8 h-16 flex items-center justify-between">
          <span className="text-sm font-bold tracking-[0.3em] uppercase text-white" style={{ fontFamily: hf }}>
            {theme.name}
          </span>
          <div className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.2em] uppercase font-medium text-white/70">
            {["Collection", "Story", "Craft", "Journal"].map(item => (
              <span key={item} className="cursor-pointer hover:text-white transition-colors duration-300">{item}</span>
            ))}
          </div>
          <div className="flex items-center gap-5 text-white/70 text-[11px] tracking-[0.15em] uppercase">
            <span className="cursor-pointer hover:text-white transition-colors">Search</span>
            <span className="cursor-pointer hover:text-white transition-colors">Bag (0)</span>
          </div>
        </div>
      </motion.nav>

      {/* ── HERO — fullscreen cinematic, no cards, no metrics ─────── */}
      <section className="relative h-screen flex items-end overflow-hidden">
        {/* Background — generative art with ambient light spill */}
        <GenerativePlaceholder
          colors={c}
          variant="hero"
          seed={42}
          keyword={theme.content.imageKeywords?.hero}
          className="absolute inset-0"
        />
        <div className="absolute bottom-0 left-0 w-full h-1/2 pointer-events-none"
          style={{ background: `linear-gradient(to top, ${c.background}, transparent)` }} />

        {/* Hero content — editorial, asymmetric */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-8 pb-20 w-full">
          <div className="grid grid-cols-12 gap-4">
            {/* Left — badge + overline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur * 1.5, ease, delay: stagger(0) }}
              className="col-span-12 md:col-span-5 flex flex-col justify-end"
            >
              <span className="text-[9px] tracking-[0.4em] uppercase font-bold mb-4 block"
                style={{ color: c.accent }}>
                {theme.content.hero.badge}
              </span>
              <h1 className="font-black leading-[0.88] tracking-[-0.03em]"
                style={{ fontFamily: hf, fontSize: "clamp(3rem, 7vw, 6.5rem)", color: c.foreground }}>
                {theme.content.hero.headline}
              </h1>
            </motion.div>

            {/* Right — supporting text + CTA, offset lower */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur * 1.5, ease, delay: stagger(2) }}
              className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col justify-end pb-2"
            >
              <p className="text-sm leading-[1.7] mb-6 max-w-xs"
                style={{ color: alpha(c.foreground, 0.5) }}>
                {theme.content.hero.subheadline}
              </p>
              <div className="flex items-center gap-4">
                <button className="text-[10px] font-bold tracking-[0.2em] uppercase px-6 h-11 transition-all active:scale-[0.97]"
                  style={{ backgroundColor: c.foreground, color: c.background, borderRadius: r }}>
                  {theme.content.hero.cta1}
                </button>
                <button className="text-[10px] font-bold tracking-[0.2em] uppercase transition-all group"
                  style={{ color: alpha(c.foreground, 0.6) }}>
                  {theme.content.hero.cta2}
                  <span className="inline-block ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="absolute bottom-8 left-8 flex items-center gap-2"
          >
            <div className="w-[1px] h-8 overflow-hidden">
              <motion.div
                className="w-full h-full"
                style={{ backgroundColor: alpha(c.foreground, 0.3) }}
                animate={{ y: ["0%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <span className="text-[9px] tracking-[0.2em] uppercase" style={{ color: alpha(c.foreground, 0.3) }}>
              Scroll
            </span>
          </motion.div>
        </div>
      </section>

      {/* ── BRAND STATEMENT — full-width typography, no container ───── */}
      <section className="px-8 py-32 md:py-40" style={{ backgroundColor: c.background }}>
        <div className="max-w-[1100px] mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: dur * 1.5, ease }}
            className="font-medium leading-[1.4] tracking-[-0.01em]"
            style={{ fontFamily: hf, color: alpha(c.foreground, 0.85), fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)" }}
          >
            {theme.content.services?.[0]?.description || "Crafted for those who understand that true luxury is found in restraint, precision, and the invisible details that separate the exceptional from the ordinary."}
          </motion.p>
        </div>
      </section>

      {/* ── PRODUCTS — editorial asymmetric layout, NOT a card grid ── */}
      <section className="px-8 pb-32" style={{ backgroundColor: c.background }}>
        <div className="max-w-[1400px] mx-auto">
          {/* Section label — top left, very quiet */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: dur, ease }}
            className="flex items-center justify-between mb-16"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase font-bold" style={{ color: alpha(c.foreground, 0.3) }}>
              Featured Collection
            </p>
            <p className="text-[10px] tracking-[0.15em] uppercase cursor-pointer hover:opacity-100 transition-opacity"
              style={{ color: alpha(c.foreground, 0.4) }}>
              View All →
            </p>
          </motion.div>

          {/* Asymmetric product layout */}
          <div className="space-y-20">
            {(theme.content.projects || []).map((project, i) => {
              const isReversed = i % 2 !== 0;
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: dur * 1.5, ease, delay: 0.1 }}
                  className={`grid grid-cols-12 gap-6 items-end ${isReversed ? "" : ""}`}
                  onMouseEnter={() => setHoveredProduct(i)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  {/* Product image placeholder — large, takes most space */}
                  <div className={`${isReversed ? "col-span-12 md:col-span-7 md:col-start-6" : "col-span-12 md:col-span-7"} relative cursor-pointer group`}>
                    <motion.div
                      className="aspect-[4/5] overflow-hidden relative"
                      style={{ borderRadius: r }}
                      animate={{ scale: hoveredProduct === i ? 1.02 : 1 }}
                      transition={{ duration: 0.6, ease }}
                    >
                      <GenerativePlaceholder
                        colors={c}
                        variant={(["product", "landscape", "editorial"] as const)[i % 3]}
                        seed={i * 17 + 7}
                        keyword={theme.content.imageKeywords?.products?.[i]}
                        orientation="portrait"
                        className="absolute inset-0"
                      />
                      {/* Floating product label */}
                      <div className="absolute bottom-6 left-6 z-10">
                        <span className="text-[9px] tracking-[0.3em] uppercase px-3 py-1.5 font-bold"
                          style={{ backgroundColor: alpha(c.background, 0.8), color: c.foreground, backdropFilter: "blur(8px)", borderRadius: "4px" }}>
                          {project.metric}
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Product info — small, quiet, offset */}
                  <div className={`${isReversed ? "col-span-12 md:col-span-4 md:col-start-1 md:row-start-1" : "col-span-12 md:col-span-4 md:col-start-9"} space-y-3 pb-4`}>
                    <p className="text-[9px] tracking-[0.3em] uppercase" style={{ color: alpha(c.foreground, 0.3) }}>
                      {project.tech.join(" · ")}
                    </p>
                    <h3 className="text-xl font-bold tracking-tight" style={{ fontFamily: hf, color: c.foreground }}>
                      {project.title}
                    </h3>
                    <p className="text-xs leading-[1.8]" style={{ color: alpha(c.foreground, 0.45) }}>
                      {project.description}
                    </p>
                    <button className="text-[10px] tracking-[0.2em] uppercase font-bold mt-2 group cursor-pointer"
                      style={{ color: alpha(c.foreground, 0.6) }}>
                      Explore
                      <span className="inline-block ml-1 group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── VALUES — horizontal strip, no cards ───────────────────── */}
      <section style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4">
          {(theme.content.services || []).slice(0, 4).map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: dur, ease, delay: stagger(i, 0.08) }}
              className="px-8 py-12 md:py-16"
              style={{ borderRight: i < 3 ? `1px solid ${c.border}` : "none" }}
            >
              <p className="text-[9px] tracking-[0.3em] uppercase font-bold mb-3" style={{ color: c.accent }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-sm font-bold mb-2" style={{ fontFamily: hf, color: c.foreground }}>
                {s.title}
              </h3>
              <p className="text-[11px] leading-[1.7]" style={{ color: alpha(c.foreground, 0.4) }}>
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── EDITORIAL QUOTE — massive type, breathing room ──────── */}
      <section className="px-8 py-32 md:py-44" style={{ backgroundColor: c.background }}>
        <div className="max-w-[900px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: dur * 1.5, ease }}
          >
            <p className="text-[9px] tracking-[0.4em] uppercase font-bold mb-8" style={{ color: c.accent }}>
              Client Testimony
            </p>
            <blockquote className="font-medium leading-[1.35] tracking-[-0.01em] mb-8"
              style={{ fontFamily: hf, color: alpha(c.foreground, 0.8), fontSize: "clamp(1.2rem, 2.5vw, 2rem)" }}>
              &ldquo;{theme.content.testimonials?.[0]?.quote || "An experience that redefines what premium means."}&rdquo;
            </blockquote>
            <div className="space-y-0.5">
              <p className="text-xs font-bold" style={{ color: c.foreground }}>
                {theme.content.testimonials?.[0]?.name || "A. Director"}
              </p>
              <p className="text-[10px]" style={{ color: alpha(c.foreground, 0.35) }}>
                {theme.content.testimonials?.[0]?.role || "Creative Director"}{theme.content.testimonials?.[0]?.company ? `, ${theme.content.testimonials[0].company}` : ""}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA — asymmetric split, not a centered card ───────────── */}
      <section className="px-8 py-24" style={{ backgroundColor: c.surface, borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: dur, ease }}
            className="col-span-12 md:col-span-6"
          >
            <h2 className="font-black leading-[0.92] tracking-[-0.02em] mb-4"
              style={{ fontFamily: hf, color: c.foreground, fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              {theme.content.contact.headline}
            </h2>
            <p className="text-sm leading-[1.7] max-w-sm" style={{ color: alpha(c.foreground, 0.45) }}>
              {theme.content.contact.subheadline}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: dur, ease, delay: 0.1 }}
            className="col-span-12 md:col-span-4 md:col-start-9"
          >
            <div className="space-y-3">
              <input placeholder="Your email" className="w-full h-12 px-4 text-xs bg-transparent border outline-none transition-colors focus:border-white/20"
                style={{ borderColor: c.border, color: c.foreground, borderRadius: r }} />
              <button className="w-full h-12 text-[10px] font-bold tracking-[0.2em] uppercase transition-all active:scale-[0.97]"
                style={{ backgroundColor: c.foreground, color: c.background, borderRadius: r }}>
                {theme.content.contact.cta}
              </button>
              <p className="text-[9px] text-center" style={{ color: alpha(c.foreground, 0.25) }}>
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER — quiet, wide, fashion-tier ─────────────────────── */}
      <footer className="px-8 py-12" style={{ backgroundColor: c.background, borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-12 gap-8 mb-16">
            <div className="col-span-12 md:col-span-4">
              <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ fontFamily: hf, color: c.foreground }}>
                {theme.name}
              </span>
              <p className="text-[11px] leading-[1.7] mt-3 max-w-xs" style={{ color: alpha(c.foreground, 0.3) }}>
                {theme.content.hero.subheadline}
              </p>
            </div>
            {[
              { title: "Shop", links: ["New Arrivals", "Best Sellers", "Collections", "Sale"] },
              { title: "Company", links: ["Story", "Sustainability", "Careers", "Press"] },
              { title: "Support", links: ["Contact", "Shipping", "Returns", "FAQ"] },
            ].map(col => (
              <div key={col.title} className="col-span-6 md:col-span-2">
                <p className="text-[9px] tracking-[0.3em] uppercase font-bold mb-4" style={{ color: alpha(c.foreground, 0.35) }}>
                  {col.title}
                </p>
                <div className="space-y-2.5">
                  {col.links.map(link => (
                    <p key={link} className="text-[11px] cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ color: alpha(c.foreground, 0.5) }}>{link}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-6" style={{ borderTop: `1px solid ${c.border}` }}>
            <span className="text-[9px]" style={{ color: alpha(c.foreground, 0.2) }}>
              © 2026 {theme.name}. All rights reserved.
            </span>
            <span className="text-[9px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>
              {theme.motion.easing}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
