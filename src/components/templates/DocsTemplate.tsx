"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";

interface Props { theme: DesignTheme; }

export default function DocsTemplate({ theme }: Props) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;

  const sections = theme.content.services || [];
  const guides = theme.content.projects || [];

  return (
    <div style={{ backgroundColor: c.background, color: c.foreground, fontFamily: theme.typography.bodyFont }}>

      {/* ── NAV ────────────────────────────────────────────────────────── */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur, ease }}
        className="w-full px-6 h-12 flex items-center justify-between" style={{ borderBottom: `1px solid ${c.border}` }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: c.primary }} />
            <span className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.name}</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5" style={{ backgroundColor: alpha(c.primary, 0.08), color: c.primary, borderRadius: r }}>Docs</span>
        </div>
        <div className="flex-1 max-w-sm mx-8 hidden md:block">
          <input type="text" placeholder="Search documentation…" className="w-full h-8 px-3 text-xs outline-none"
            style={{ backgroundColor: c.surface, border: `1px solid ${c.border}`, borderRadius: r, color: c.foreground }} />
        </div>
        <div className="flex items-center gap-4">
          {["GitHub", "API"].map((i) => (
            <span key={i} className="text-[11px] font-medium cursor-pointer opacity-40 hover:opacity-100 transition-opacity">{i}</span>
          ))}
        </div>
      </motion.nav>

      {/* ── LAYOUT: Sidebar + Main ────────────────────────────────────── */}
      <div className="flex max-w-7xl mx-auto min-h-[70vh]">

        {/* Sidebar */}
        <motion.aside initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: dur, ease }}
          className="hidden md:block w-56 shrink-0 py-8 pr-6 pl-6" style={{ borderRight: `1px solid ${c.border}` }}>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] block mb-4" style={{ color: alpha(c.foreground, 0.3) }}>Navigation</span>
          {sections.map((sec, i) => (
            <div key={sec.title} className="mb-1">
              <span className={`text-xs font-medium block py-1.5 px-2 cursor-pointer transition-colors ${i === 0 ? "font-bold" : ""}`}
                style={{
                  color: i === 0 ? c.primary : alpha(c.foreground, 0.5),
                  backgroundColor: i === 0 ? alpha(c.primary, 0.08) : "transparent",
                  borderRadius: r,
                }}>
                {sec.title}
              </span>
            </div>
          ))}
        </motion.aside>

        {/* Main content */}
        <main className="flex-1 px-8 py-10 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease }}>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] block mb-2" style={{ color: c.primary }}>{theme.content.hero.badge}</span>
            <h1 className="text-3xl font-black tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{theme.content.hero.headline}</h1>
            <p className="mt-4 text-base leading-relaxed" style={{ color: alpha(c.foreground, 0.6) }}>{theme.content.hero.subheadline}</p>
          </motion.div>

          {/* Quick start code block */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur, ease, delay: stagger(1) }}
            className="mt-8 overflow-hidden" style={{ borderRadius: r, border: `1px solid ${c.border}` }}>
            <div className="px-4 py-2 flex items-center justify-between" style={{ backgroundColor: alpha(c.foreground, 0.03), borderBottom: `1px solid ${c.border}` }}>
              <span className="text-[10px] font-mono font-bold" style={{ color: alpha(c.foreground, 0.4) }}>Quick Start</span>
              <span className="text-[10px] font-mono cursor-pointer" style={{ color: c.primary }}>Copy</span>
            </div>
            <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto" style={{ backgroundColor: alpha(c.foreground, 0.02), color: alpha(c.foreground, 0.7) }}>
              <code>{`npm install ${theme.name.toLowerCase().replace(/\s+/g, "-")}

import { init } from '${theme.name.toLowerCase().replace(/\s+/g, "-")}'

const client = init({
  apiKey: process.env.API_KEY
})

await client.connect()`}</code>
            </pre>
          </motion.div>

          {/* Guide sections */}
          <div className="mt-12 space-y-10">
            {guides.map((guide, i) => (
              <motion.div key={guide.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur, ease, delay: stagger(i + 2, 0.05) }}>
                <h2 className="text-lg font-bold tracking-tight mb-2" style={{ fontFamily: theme.typography.headingFont }}>{guide.title}</h2>
                <p className="text-sm leading-relaxed" style={{ color: alpha(c.foreground, 0.55) }}>{guide.description}</p>
                <div className="flex gap-2 mt-3">
                  {guide.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono font-medium px-2 py-0.5"
                      style={{ backgroundColor: alpha(c.primary, 0.06), color: c.primary, borderRadius: r }}>{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Features grid */}
          <div className="mt-12">
            <h2 className="text-lg font-bold tracking-tight mb-6" style={{ fontFamily: theme.typography.headingFont }}>Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(theme.content.features?.length ? theme.content.features : theme.content.services).slice(0, 4).map((f, i) => (
                <motion.div key={f.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: dur, ease, delay: stagger(i + 4, 0.04) }}
                  className="p-4" style={{ backgroundColor: c.surface, border: `1px solid ${c.border}`, borderRadius: r }}>
                  <span className="text-base block mb-2" style={{ color: c.primary }}>{f.icon}</span>
                  <h3 className="text-sm font-bold tracking-tight" style={{ fontFamily: theme.typography.headingFont }}>{f.title}</h3>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: alpha(c.foreground, 0.45) }}>{f.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <footer className="px-6 py-6" style={{ borderTop: `1px solid ${c.border}` }}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-xs font-bold" style={{ color: alpha(c.foreground, 0.3) }}>{theme.name} Docs</span>
          <span className="text-[10px] font-mono" style={{ color: alpha(c.foreground, 0.15) }}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
