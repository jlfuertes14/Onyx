"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface Props { theme: DesignTheme; }

export default function EducationTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const courses = theme.content.projects || [];
  const features = theme.content.features?.length ? theme.content.features : theme.content.services;
  const instructors = theme.content.testimonials || [];

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV ────────────────────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-8 h-14 flex items-center justify-between" style={{ borderBottom: `1px solid ${c.border}` }}>
        <span className="text-base font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
        <div className="hidden md:flex items-center gap-6">
          {["Courses", "Instructors", "Pricing", "Resources"].map((i) => (
            <span key={i} className="text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{i}</span>
          ))}
        </div>
        <button className="text-[11px] font-bold px-5 py-2 transition-all active:scale-[0.97]"
          style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>{theme.content.hero.cta1}</button>
      </motion.nav>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="px-8 py-24 md:py-32">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}
              className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 mb-5 rounded-full border"
              style={{ color: c.primary, borderColor: c.border, backgroundColor: alpha(c.primary, 0.06) }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c.primary }} />{theme.content.hero.badge}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
              className="font-black tracking-tight leading-[1.05]" style={{ fontFamily: theme.typography.headingFont, fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}>
              {theme.content.hero.headline}
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(2) }}
              className="mt-4 text-base leading-relaxed" style={{ color: alpha(c.foreground, 0.55) }}>{theme.content.hero.subheadline}</motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(3) }} className="mt-8 flex gap-3">
              <button className="h-11 px-7 text-sm font-bold transition-all active:scale-[0.97]" style={{ backgroundColor: c.primary, color: c.background, borderRadius: r }}>
                {theme.content.hero.cta1}
              </button>
              <button className="h-11 px-7 text-sm font-bold border transition-all active:scale-[0.97]" style={{ borderColor: c.border, color: alpha(c.foreground, 0.7), borderRadius: r }}>
                {theme.content.hero.cta2}
              </button>
            </motion.div>
            <div className="mt-8 flex gap-6">
              {theme.content.hero.stats.slice(0, 3).map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease, delay: stagger(i + 4, 0.06) }}>
                  <span className="text-lg font-black block" style={{ color: c.primary }}>{s.value}</span>
                  <span className="text-[10px] uppercase tracking-[0.12em]" style={{ color: alpha(c.foreground, 0.35) }}>{s.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: dur * 1.2, ease, delay: stagger(2) }}
            className="relative overflow-hidden" style={{ borderRadius: r, aspectRatio: "4/3" }}>
            <GenerativePlaceholder colors={c} variant="abstract" seed={63} keyword={theme.content.imageKeywords?.hero} className="w-full h-full" />
          </motion.div>
        </div>
      </section>

      {/* ── COURSES: Curriculum cards ─────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight text-center mb-10" style={{ fontFamily: theme.typography.headingFont }}>Popular Courses</h2>
          <div className="space-y-3">
            {courses.map((course, i) => (
              <motion.div key={course.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.05) }}
                className="flex items-center gap-5 p-5 group cursor-pointer transition-colors"
                style={{ backgroundColor: c.background, border: `1px solid ${c.border}`, borderRadius: r }}>
                <span className="text-sm font-mono font-bold shrink-0 w-8 text-center" style={{ color: alpha(c.foreground, 0.2) }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{course.title}</h3>
                  <p className="text-xs mt-0.5 truncate" style={{ color: alpha(c.foreground, 0.4) }}>{course.description}</p>
                </div>
                <div className="hidden md:flex gap-1.5 shrink-0">
                  {course.tech.slice(0, 2).map((t) => (
                    <span key={t} className="text-[10px] font-medium px-2 py-0.5" style={{ backgroundColor: alpha(c.primary, 0.08), color: c.primary, borderRadius: r }}>{t}</span>
                  ))}
                </div>
                <span className="text-xs font-bold shrink-0" style={{ color: c.primary }}>{course.metric}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: c.primary }}>→</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────────────── */}
      <section className="px-8 py-20" style={{ backgroundColor: c.background }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight text-center mb-10" style={{ fontFamily: theme.typography.headingFont }}>Why Learn With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.slice(0, 3).map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i, 0.07) }} className="text-center">
                <span className="text-2xl block mb-3" style={{ color: c.primary }}>{f.icon}</span>
                <h3 className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{f.title}</h3>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: alpha(c.foreground, 0.45) }}>{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INSTRUCTORS ───────────────────────────────────────────────── */}
      {instructors.length > 0 && (
        <section className="px-8 py-20" style={{ backgroundColor: c.surface }}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-black tracking-tight text-center mb-10" style={{ fontFamily: theme.typography.headingFont }}>Meet the Instructors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {instructors.slice(0, 4).map((inst, i) => (
                <motion.div key={inst.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: dur, ease, delay: stagger(i, 0.06) }}
                  className="flex gap-4 p-4" style={{ backgroundColor: c.background, border: `1px solid ${c.border}`, borderRadius: r }}>
                  <div className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center text-base font-bold"
                    style={{ backgroundColor: alpha(c.primary, 0.1), color: c.primary }}>{inst.name.charAt(0)}</div>
                  <div>
                    <h3 className="text-sm font-bold" style={{ fontFamily: theme.typography.headingFont }}>{inst.name}</h3>
                    <p className="text-[10px] mt-0.5" style={{ color: alpha(c.foreground, 0.4) }}>{inst.role}, {inst.company}</p>
                    <p className="text-xs mt-2 leading-relaxed" style={{ color: alpha(c.foreground, 0.5) }}>&ldquo;{inst.quote}&rdquo;</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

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
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-sm font-black" style={{ fontFamily: theme.typography.headingFont, color: alpha(c.foreground, 0.3) }}>{theme.name}</span>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
