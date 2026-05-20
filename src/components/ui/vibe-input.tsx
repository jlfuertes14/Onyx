"use client";

import React, { useState, useRef, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Loader2, MessageSquarePlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { generateTheme, refineTheme } from "@/lib/ai/generate-theme";
import { useThemeStore } from "@/lib/theme/store";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const EXAMPLE_VIBES = [
  "Dark brutalist fashion brand",
  "Liquid glass SaaS dashboard",
  "Swiss grid editorial magazine",
  "Neon cyberpunk portfolio",
];

export default function VibeInput({ compact = false }: { compact?: boolean }) {
  const { theme, isForging, setIsForging, setTheme, vibe: storeVibe, setVibe: setStoreVibe, addMessage, conversationHistory } = useThemeStore();
  const [vibe, setVibe] = useState(storeVibe);
  const [isFocused, setIsFocused] = useState(false);
  const [exampleIdx, setExampleIdx] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Sync from store when it changes (e.g. landing page sets it)
  React.useEffect(() => {
    // Only sync if the input is empty or matches store, otherwise we might overwrite user typing
    if (!vibe) setVibe(storeVibe);
  }, [storeVibe]);

  const handleVibeChange = (newVibe: string) => {
    setVibe(newVibe);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!vibe.trim() || isForging) return;

    const currentVibe = vibe;
    if (!theme) setStoreVibe(vibe);
    setIsForging(true);
    addMessage({ role: "user", content: currentVibe });
    
    try {
      if (theme) {
        const refinedTheme = await refineTheme(theme, conversationHistory, currentVibe);
        setTheme(refinedTheme);
        addMessage({ role: "model", content: "Refined theme." });
        setVibe(""); // Clear for next refinement
      } else {
        const newTheme = await generateTheme(currentVibe);
        setTheme(newTheme);
        addMessage({ role: "model", content: "Generated theme." });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsForging(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const cycleExample = () => {
    const next = (exampleIdx + 1) % EXAMPLE_VIBES.length;
    setExampleIdx(next);
    handleVibeChange(EXAMPLE_VIBES[next]);
    textareaRef.current?.focus();
  };

  if (compact) {
    return (
      <div className="space-y-2">
        <div
          className={cn(
            "relative rounded-xl border transition-all duration-200",
            isFocused
              ? "border-white/20 bg-white/[0.04]"
              : "border-white/[0.06] bg-white/[0.02]"
          )}
        >
          <textarea
            ref={textareaRef}
            value={vibe}
            onChange={(e) => handleVibeChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="e.g. Dark brutalist fashion brand with aggressive typography..."
            rows={3}
            className="w-full bg-transparent border-none outline-none py-3 px-3 text-xs font-medium placeholder:text-white/20 resize-none leading-relaxed"
          />
          <div className="flex items-center justify-between px-3 pb-2">
            <button
              type="button"
              onClick={cycleExample}
              className="text-[9px] text-white/20 hover:text-white/40 transition-colors tracking-wider uppercase font-bold"
            >
              ↻ Example
            </button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.1, ease: EASE_OUT }}
              onClick={() => handleSubmit()}
              disabled={!vibe.trim() || isForging}
              className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-lg bg-white text-black disabled:opacity-30 transition-opacity"
            >
              {isForging ? (
                <Loader2 size={10} className="animate-spin" />
              ) : (
                <Sparkles size={10} />
              )}
              {isForging ? "Forging" : "Forge"}
            </motion.button>
          </div>
        </div>
        <p className="text-[9px] text-white/20 font-mono px-1">
          ⏎ Enter to forge · Shift+Enter for newline
        </p>
      </div>
    );
  }

  // Full-size version (kept for flexibility)
  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <motion.div
        animate={{
          boxShadow: isFocused
            ? "0 0 40px rgba(255,255,255,0.08)"
            : "0 0 0px rgba(255,255,255,0)",
        }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className={cn(
          "relative flex items-center bg-white/[0.03] border border-white/10 rounded-2xl p-2 transition-colors duration-300",
          isFocused ? "border-white/20 bg-white/[0.05]" : "hover:border-white/15"
        )}
      >
        <div className="pl-4 text-white/40">
          <Sparkles size={20} />
        </div>

        <input
          type="text"
          value={vibe}
          onChange={(e) => handleVibeChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Describe a vibe (e.g. 'Industrial Cyberpunk', 'Swiss Minimalism')..."
          className="w-full bg-transparent border-none outline-none py-4 px-4 text-lg font-medium placeholder:text-white/20"
        />

        <AnimatePresence>
          {(vibe || isForging) && (
            <motion.button
              initial={{ opacity: 0, x: -10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -10, scale: 0.9 }}
              whileTap={!isForging ? { scale: 0.95 } : {}}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              type="submit"
              disabled={isForging}
              className="bg-white text-black p-3 rounded-xl mr-1 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)] disabled:opacity-50"
            >
              {isForging ? (
                <Loader2 size={20} strokeWidth={3} className="animate-spin" />
              ) : (
                <ArrowRight size={20} strokeWidth={3} />
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: isFocused ? 1 : 0 }}
        transition={{ duration: 0.2, ease: EASE_OUT }}
        className="absolute -bottom-8 left-6 text-xs text-white/30 font-medium tracking-wide uppercase"
      >
        Press Enter to forge design system
      </motion.p>
    </form>
  );
}
