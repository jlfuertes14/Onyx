"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import VibeInput from "@/components/ui/vibe-input";
import { useThemeStore } from "@/lib/theme/store";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const TokenRow = ({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: string;
  color?: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -8 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.4, ease: EASE_OUT, delay }}
    className="flex items-center justify-between py-2.5 border-b border-white/[0.06] last:border-0"
  >
    <span className="text-xs font-semibold tracking-[0.1em] uppercase text-white/50">
      {label}
    </span>
    <div className="flex items-center gap-2">
      {color && (
        <div
          className="w-3.5 h-3.5 rounded-full border border-white/15 flex-shrink-0"
          style={{ backgroundColor: color }}
        />
      )}
      <span className="text-xs font-mono text-white/90 truncate max-w-[120px]">
        {value}
      </span>
    </div>
  </motion.div>
);

export default function ForgePanel() {
  const { theme, isForging, resetTheme } = useThemeStore();

  return (
    <aside className="w-[340px] flex-shrink-0 h-screen bg-[#080808] border-r border-white/[0.06] flex flex-col overflow-hidden">
      {/* Top Brand — clickable to return to landing */}
      <div className="px-6 py-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <button
            onClick={resetTheme}
            className="flex items-center gap-2.5 group cursor-pointer"
            title="Return to landing"
          >
            <Image src="/onyx-logo.png" alt="Onyx" width={22} height={22} className="rounded-sm group-hover:shadow-[0_0_12px_rgba(255,255,255,0.2)] transition-shadow" />
            <span className="text-sm font-bold tracking-[0.15em] uppercase text-white group-hover:text-white transition-colors">
              Onyx
            </span>
          </button>
          <span className="ml-auto text-[10px] font-mono text-white/40 border border-white/15 px-1.5 py-0.5 rounded">
            v1.0
          </span>
        </div>
        <p className="mt-3 text-xs text-white/50 leading-relaxed">
          Describe a website vibe or aesthetic. Onyx generates a crystalline
          design system and renders it live.
        </p>
      </div>

      {/* Vibe Input */}
      <div className="px-4 py-4 border-b border-white/[0.06]">
        <VibeInput compact />
      </div>

      {/* Token Readout */}
      <div className="flex-1 overflow-y-auto px-5 py-5 scrollbar-none">
        <AnimatePresence mode="wait">
          {isForging && (
            <motion.div
              key="forging"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-48 gap-3"
            >
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-full border border-white/10" />
                <div className="absolute inset-0 rounded-full border-t border-white/50 animate-spin" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/40 animate-pulse">
                Crystallizing...
              </p>
            </motion.div>
          )}

          {!isForging && !theme && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-1.5 mt-2"
            >
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-white/30 mb-3">
                Tokens
              </p>
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-8 rounded bg-white/[0.03] border border-white/[0.04] animate-pulse"
                  style={{ animationDelay: `${i * 60}ms` }}
                />
              ))}
            </motion.div>
          )}

          {!isForging && theme && (
            <motion.div
              key={theme.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* System name */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/40 mb-1">
                  System
                </p>
                <p className="text-base font-bold text-white truncate">
                  {theme.name}
                </p>
              </div>

              {/* Layout / Template */}
              {theme.layout && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2">
                    Layout
                  </p>
                  <div className="space-y-0">
                    <TokenRow label="Template" value={theme.layout.template} delay={0} />
                    <TokenRow label="Style" value={theme.layout.style} delay={0.04} />
                  </div>
                </div>
              )}

              {/* Colors */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2">
                  Colors
                </p>
                <div className="space-y-0">
                  {Object.entries(theme.colors).map(([key, val], i) => (
                    <TokenRow
                      key={key}
                      label={key}
                      value={val}
                      color={val}
                      delay={i * 0.04}
                    />
                  ))}
                </div>
              </div>

              {/* Typography */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2">
                  Typography
                </p>
                <div className="space-y-0">
                  <TokenRow label="Heading" value={theme.typography.headingFont} delay={0} />
                  <TokenRow label="Body" value={theme.typography.bodyFont} delay={0.04} />
                  <TokenRow label="Base" value={`${theme.typography.baseSize}px`} delay={0.08} />
                  <TokenRow label="Scale" value={`${theme.typography.scale}x`} delay={0.12} />
                </div>
              </div>

              {/* Motion */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2">
                  Motion
                </p>
                <div className="space-y-0">
                  <TokenRow label="Easing" value={theme.motion.easing} delay={0} />
                  <TokenRow label="Fast" value={`${theme.motion.duration.fast}ms`} delay={0.04} />
                  <TokenRow label="Standard" value={`${theme.motion.duration.standard}ms`} delay={0.08} />
                  <TokenRow label="Slow" value={`${theme.motion.duration.slow}ms`} delay={0.12} />
                </div>
              </div>

              {/* Aesthetics */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2">
                  Aesthetics
                </p>
                <div className="space-y-0">
                  <TokenRow label="Radius" value={theme.aesthetics.radius} delay={0} />
                  <TokenRow label="Glass" value={theme.aesthetics.glassmorphism ? "Yes" : "No"} delay={0.04} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom attribution */}
      <div className="px-6 py-3 border-t border-white/[0.06]">
        <p className="text-[10px] font-mono text-white/30 tracking-wider">
          Powered by Gemini Flash
        </p>
      </div>
    </aside>
  );
}
