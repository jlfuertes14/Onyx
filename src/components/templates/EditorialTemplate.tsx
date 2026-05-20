"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function EditorialTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const articles = theme.content.projects || [];
  const featured = articles[0];
  const grid = articles.slice(1, 4);

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── MASTHEAD: Centered name + category tabs ───────────────────── */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur, ease }}
        className="w-full text-center pt-6 pb-0"
        style={{ borderBottom: `1px solid ${c.border}` }}
      >
        <span
          className="text-[10px] font-bold uppercase tracking-[0.3em] block mb-2"
          style={{ color: c.primary }}
        >
          {theme.content.hero.badge}
        </span>
        <h1
          className="font-black tracking-tighter"
          style={{
            fontFamily: theme.typography.headingFont,
            color: c.foreground,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            lineHeight: 1,
          }}
        >
          {theme.name}
        </h1>
        <nav className="mt-5 flex items-center justify-center gap-6 px-6 pb-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {(theme.content.sections?.slice(0, 6) || ["Culture", "Tech", "Design", "Opinion", "World"]).map((cat, i) => (
            <span
              key={cat}
              className="text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap cursor-pointer transition-opacity shrink-0"
              style={{
                color: i === 0 ? c.primary : alpha(c.foreground, 0.4),
                opacity: i === 0 ? 1 : 0.7,
              }}
            >
              {cat}
            </span>
          ))}
        </nav>
      </motion.header>

      {/* ── FEATURED ARTICLE: Full-bleed image + overlaid headline ──── */}
      {featured && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: dur * 1.2, ease, delay: stagger(1) }}
          className="relative w-full overflow-hidden cursor-pointer group"
          style={{ aspectRatio: "21/9", minHeight: 320 }}
        >
          <GenerativePlaceholder
            colors={c}
            variant="hero"
            seed={33}
            keyword={theme.content.imageKeywords?.hero}
            className="absolute inset-0"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to top, ${c.background} 0%, ${alpha(c.background, 0.6)} 40%, transparent 70%)`,
            }}
          />
          <div className="absolute z-10 bottom-0 left-0 w-full p-8 md:p-12">
            <div className="max-w-3xl">
              <span
                className="text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 mb-4 inline-block"
                style={{
                  backgroundColor: c.primary,
                  color: c.background,
                  borderRadius: r,
                }}
              >
                Featured
              </span>
              <h2
                className="font-black tracking-tight leading-[1.05] group-hover:translate-x-1 transition-transform"
                style={{
                  fontFamily: theme.typography.headingFont,
                  color: c.foreground,
                  fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)",
                  textShadow: `0 2px 20px ${alpha(c.background, 0.6)}`,
                }}
              >
                {featured.title}
              </h2>
              <p
                className="mt-3 text-sm leading-relaxed max-w-lg"
                style={{ color: alpha(c.foreground, 0.7) }}
              >
                {featured.description}
              </p>
              <div className="mt-4 flex items-center gap-3">
                {featured.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-medium uppercase tracking-wider"
                    style={{ color: alpha(c.foreground, 0.4) }}
                  >
                    {t}
                  </span>
                ))}
                <span className="text-[10px]" style={{ color: alpha(c.foreground, 0.2) }}>·</span>
                <span className="text-[10px]" style={{ color: alpha(c.foreground, 0.3) }}>
                  {featured.metric}
                </span>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* ── ARTICLE GRID: Magazine masonry ────────────────────────────── */}
      <section className="px-6 md:px-8 py-16" style={{ backgroundColor: c.background }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {grid.map((article, i) => {
              const isWide = i === 0;
              return (
                <motion.article
                  key={article.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: dur, ease, delay: stagger(i, 0.08) }}
                  className={`group cursor-pointer ${isWide ? "md:col-span-2" : ""}`}
                >
                  <div
                    className="relative overflow-hidden mb-4"
                    style={{
                      borderRadius: r,
                      aspectRatio: isWide ? "16/9" : "4/3",
                    }}
                  >
                    <GenerativePlaceholder
                      colors={c}
                      variant={isWide ? "landscape" : "abstract"}
                      seed={i * 29 + 7}
                      keyword={theme.content.imageKeywords?.products?.[i] || article.title}
                      className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    {article.tech.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-bold uppercase tracking-[0.15em]"
                        style={{ color: c.primary }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3
                    className={`${isWide ? "text-xl" : "text-base"} font-bold tracking-tight leading-snug group-hover:translate-x-0.5 transition-transform`}
                    style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
                  >
                    {article.title}
                  </h3>
                  <p
                    className="mt-2 text-xs leading-relaxed line-clamp-2"
                    style={{ color: alpha(c.foreground, 0.45) }}
                  >
                    {article.description}
                  </p>
                  <p className="mt-2 text-[10px] font-medium" style={{ color: alpha(c.foreground, 0.25) }}>
                    {article.metric}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PULL QUOTE: Editorial divider ─────────────────────────────── */}
      <section
        className="px-6 py-16"
        style={{ borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, ease }}
          className="max-w-3xl mx-auto text-center"
        >
          <blockquote
            className="font-black tracking-tight leading-[1.1] italic"
            style={{
              fontFamily: theme.typography.headingFont,
              color: c.foreground,
              fontSize: "clamp(1.3rem, 3vw, 2.2rem)",
            }}
          >
            &ldquo;{theme.content.testimonials?.[0]?.quote || theme.content.hero.subheadline}&rdquo;
          </blockquote>
          {theme.content.testimonials?.[0] && (
            <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.15em]" style={{ color: alpha(c.foreground, 0.3) }}>
              {theme.content.testimonials[0].name}, {theme.content.testimonials[0].company}
            </p>
          )}
        </motion.div>
      </section>

      {/* ── MORE STORIES: Simple list ─────────────────────────────────── */}
      <section className="px-6 md:px-8 py-16" style={{ backgroundColor: c.background }}>
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-xs font-bold uppercase tracking-[0.2em] mb-8"
            style={{ color: alpha(c.foreground, 0.3) }}
          >
            More Stories
          </h2>
          <div className="space-y-0">
            {theme.content.services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.05) }}
                className="flex items-center justify-between py-5 group cursor-pointer"
                style={{ borderBottom: `1px solid ${c.border}` }}
              >
                <div>
                  <h3
                    className="text-base font-bold tracking-tight group-hover:translate-x-1 transition-transform"
                    style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
                  >
                    {svc.title}
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: alpha(c.foreground, 0.35) }}>
                    {svc.description}
                  </p>
                </div>
                <span className="text-base opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-4" style={{ color: c.primary }}>
                  →
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER: Inline subscribe ──────────────────────────────── */}
      <section className="px-6 py-16" style={{ backgroundColor: c.surface }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, ease }}
          className="max-w-xl mx-auto text-center"
        >
          <h2
            className="text-2xl font-black tracking-tight"
            style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
          >
            {theme.content.contact.headline}
          </h2>
          <p className="mt-2 text-sm" style={{ color: alpha(c.foreground, 0.45) }}>
            {theme.content.contact.subheadline}
          </p>
          <div className="mt-6 flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 h-10 px-4 text-sm outline-none"
              style={{
                backgroundColor: c.background,
                border: `1px solid ${c.border}`,
                borderRadius: r,
                color: c.foreground,
              }}
            />
            <button
              className="h-10 px-5 text-sm font-bold shrink-0 transition-all active:scale-[0.97]"
              style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}
            >
              {theme.content.contact.cta}
            </button>
          </div>
        </motion.div>
      </section>

      {/* ── FOOTER: Multi-column newspaper style ─────────────────────── */}
      <footer className="px-6 md:px-8 py-10" style={{ borderTop: `1px solid ${c.border}`, backgroundColor: c.background }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <span
              className="text-sm font-black tracking-tight block mb-4"
              style={{ fontFamily: theme.typography.headingFont, color: c.foreground }}
            >
              {theme.name}
            </span>
            <p className="text-xs leading-relaxed" style={{ color: alpha(c.foreground, 0.35) }}>
              {theme.content.hero.subheadline}
            </p>
          </div>
          {[
            { title: "Sections", items: (theme.content.sections || ["Culture", "Tech", "Design"]).slice(0, 4) },
            { title: "Company", items: ["About", "Contact", "Careers", "Press"] },
            { title: "Connect", items: ["Twitter", "LinkedIn", "RSS", "Newsletter"] },
          ].map((col) => (
            <div key={col.title}>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] block mb-3" style={{ color: alpha(c.foreground, 0.3) }}>
                {col.title}
              </span>
              <div className="space-y-2">
                {col.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs block cursor-pointer hover:opacity-100 transition-opacity"
                    style={{ color: alpha(c.foreground, 0.45) }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-4 flex items-center justify-between" style={{ borderTop: `1px solid ${c.border}` }}>
          <span className="text-[10px]" style={{ color: alpha(c.foreground, 0.15) }}>
            © {new Date().getFullYear()} {theme.name}
          </span>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.12) }}>
            {theme.motion.easing}
          </span>
        </div>
      </footer>
    </div>
  );
}
