"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useThemeStore } from "@/lib/theme/store";
import ThemeShowcase from "./ThemeShowcase";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function PreviewPanel() {
  const { theme, isForging } = useThemeStore();

  return (
    <div className="flex-1 h-screen overflow-hidden relative bg-[#0c0c0c] isolate" style={{ contain: "strict" }}>
      {/* Browser chrome bar */}
      <div className="absolute top-0 left-0 right-0 z-10 h-10 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-white/[0.04] flex items-center px-4 gap-3">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
        </div>
        <div className="flex-1 h-5 mx-4 rounded-sm bg-white/[0.03] border border-white/[0.05] flex items-center px-2.5">
          <span className="text-[10px] font-mono text-white/20">
            {theme ? `preview.onyx.app — ${theme.name}` : "preview.onyx.app — Awaiting forge..."}
          </span>
        </div>
        <span className="text-[9px] font-mono text-white/15 tracking-widest uppercase">Live</span>
      </div>

      {/* Preview area */}
      <div className="absolute inset-0 top-10 overflow-y-auto">
        <AnimatePresence mode="wait">
          {isForging && (
            <motion.div
              key="forging"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="h-full min-h-[calc(100vh-40px)] flex flex-col items-center justify-center gap-6"
            >
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border border-white/5" />
                <div className="absolute inset-0 rounded-full border-t border-white/30 animate-spin" />
                <div className="absolute inset-2 rounded-full border border-white/5" />
                <div className="absolute inset-2 rounded-full border-b border-white/20 animate-spin [animation-direction:reverse] [animation-duration:0.7s]" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-bold text-white/40 tracking-widest uppercase animate-pulse">
                  Crystallizing Design System
                </p>
                <p className="text-[10px] text-white/20 font-mono">
                  Forging tokens, typography, and motion profiles...
                </p>
              </div>
            </motion.div>
          )}

          {!isForging && !theme && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="h-full min-h-[calc(100vh-40px)] flex flex-col items-center justify-center gap-4"
            >
              {/* Grid lines decoration */}
              <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                  backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                  backgroundSize: "48px 48px",
                }}
              />
              <div className="relative z-10 text-center space-y-3 max-w-xs">
                <div className="w-12 h-12 mx-auto rounded-2xl border border-white/10 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/30">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-white/25 tracking-tight">
                  Your generated website will appear here
                </p>
                <p className="text-[11px] text-white/15 leading-relaxed">
                  Type a vibe in the left panel to forge a crystalline design system and see it rendered live.
                </p>
              </div>
            </motion.div>
          )}

          {!isForging && theme && (
            <motion.div
              key={theme.name}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="min-h-[calc(100vh-40px)]"
            >
              <ThemeShowcase />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
