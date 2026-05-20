"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Sparkles,
  ArrowUp,
  Loader2,
  ShoppingBag,
  Briefcase,
  Rocket,
  Palette,
  Layout,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { generateTheme } from "@/lib/ai/generate-theme";
import { useThemeStore } from "@/lib/theme/store";
import { WebGLShader } from "@/components/ui/web-gl-shader";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const QUICK_PROMPTS = [
  { icon: <ShoppingBag className="w-3.5 h-3.5" />, label: "Fashion E-Commerce", vibe: "Dark luxury fashion brand with cinematic hero and editorial product layouts" },
  { icon: <Briefcase className="w-3.5 h-3.5" />, label: "Developer Portfolio", vibe: "Minimal developer portfolio with brutalist typography and dark mode" },
  { icon: <Rocket className="w-3.5 h-3.5" />, label: "SaaS Landing", vibe: "Modern SaaS landing page with glassmorphism and gradient accents" },
  { icon: <Palette className="w-3.5 h-3.5" />, label: "Creative Agency", vibe: "Swiss grid creative agency with bold color blocking and editorial layouts" },
  { icon: <Layout className="w-3.5 h-3.5" />, label: "Startup MVP", vibe: "Clean startup landing page with trust signals, social proof, and conversion focus" },
  { icon: <Globe className="w-3.5 h-3.5" />, label: "Blog / Magazine", vibe: "Elegant editorial magazine with large typography and immersive reading experience" },
];

// Auto-resize textarea hook
function useAutoResizeTextarea({ minHeight, maxHeight }: { minHeight: number; maxHeight?: number }) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(
    (reset?: boolean) => {
      const textarea = textareaRef.current;
      if (!textarea) return;
      if (reset) {
        textarea.style.height = `${minHeight}px`;
        return;
      }
      textarea.style.height = `${minHeight}px`;
      const newHeight = Math.max(minHeight, Math.min(textarea.scrollHeight, maxHeight ?? Infinity));
      textarea.style.height = `${newHeight}px`;
    },
    [minHeight, maxHeight],
  );

  useEffect(() => {
    if (textareaRef.current) textareaRef.current.style.height = `${minHeight}px`;
  }, [minHeight]);

  return { textareaRef, adjustHeight };
}

export default function LandingView() {
  const [vibe, setVibe] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const { isForging, setIsForging, setTheme, setVibe: setStoreVibe, savedThemes, deleteThemeFromVault } = useThemeStore();
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 52,
    maxHeight: 160,
  });

  const handleSubmit = async () => {
    if (!vibe.trim() || isForging) return;
    setStoreVibe(vibe);
    setIsForging(true);
    try {
      const theme = await generateTheme(vibe);
      setTheme(theme);
    } catch (error) {
      console.error(error);
    } finally {
      setIsForging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setVibe(prompt);
    textareaRef.current?.focus();
    // Auto-submit after a beat
    setTimeout(() => {
      adjustHeight();
    }, 50);
  };

  return (
    <div className="relative w-full h-screen flex flex-col items-center overflow-y-auto bg-black scrollbar-none">
      {/* WebGL Shader Background */}
      <div className="fixed inset-0 z-0">
        <WebGLShader className="w-full h-full" />
      </div>

      {/* Dark vignette overlays for readability */}
      <div className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      <div className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-r from-black/30 via-transparent to-black/30" />

      {/* Content wrapper */}
      <div className="relative z-10 w-full flex flex-col items-center min-h-screen">
        {/* Centered Content */}
        <div className="w-full flex-1 flex flex-col items-center justify-center pt-24 pb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
            className="text-center mb-12"
          >
            {/* Logo mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-5"
            >
              <Image
                src="/onyx-logo.png"
                alt="Onyx"
                width={40}
                height={40}
                className="rounded-lg shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              />
              <span className="text-lg font-bold tracking-[0.25em] uppercase text-white/90">
                Onyx
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-white leading-[1.1]">
              Design is Everything
            </h1>
            <p className="mt-4 text-white/70 text-base md:text-lg max-w-md mx-auto leading-relaxed">
              Describe a vibe. Onyx forges a crystalline design system and renders it live.
            </p>

            {/* Status beacon */}
            <div className="mt-5 flex items-center justify-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <p className="text-xs text-emerald-500/90 font-medium tracking-wide">
                Powered by Gemini Flash
              </p>
            </div>
          </motion.div>

          {/* Input Section — positioned at bottom area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.3 }}
            className="w-full max-w-2xl px-6"
          >
            {/* Chat Input Container */}
            <div
              className={cn(
                "relative rounded-2xl border transition-all duration-300",
                "bg-black/50 backdrop-blur-xl",
                isFocused
                  ? "border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.06)]"
                  : "border-white/[0.08] hover:border-white/12",
              )}
            >
              <textarea
                ref={textareaRef}
                value={vibe}
                onChange={(e) => {
                  setVibe(e.target.value);
                  adjustHeight();
                }}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Describe your vision... e.g. 'Dark luxury fashion brand with cinematic imagery'"
                disabled={isForging}
                className={cn(
                  "w-full px-5 py-4 resize-none border-none bg-transparent",
                  "text-white text-base font-medium leading-relaxed",
                  "focus:outline-none focus:ring-0",
                  "placeholder:text-white/50",
                  "disabled:opacity-50",
                )}
                style={{ overflow: "hidden", minHeight: "52px" }}
              />

              {/* Footer: Hint + Submit */}
              <div className="flex items-center justify-between px-4 pb-3">
                <span className="text-xs text-white/50 font-mono tracking-wide">
                  ⏎ Enter to forge · Shift+Enter for newline
                </span>

                <AnimatePresence mode="wait">
                  {isForging ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white/60"
                    >
                      <Loader2 size={14} className="animate-spin" />
                      <span className="text-xs font-bold tracking-wider uppercase">Crystallizing...</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="submit"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      <LiquidButton
                        size="md"
                        onClick={handleSubmit}
                        disabled={!vibe.trim()}
                        className={cn(
                          "border border-white/20 rounded-xl gap-1.5",
                          !vibe.trim() && "opacity-30 cursor-not-allowed",
                        )}
                      >
                        <Sparkles size={12} />
                        <span className="text-xs font-bold tracking-wider uppercase">Forge</span>
                        <ArrowUp size={12} />
                      </LiquidButton>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Quick Action Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center justify-center flex-wrap gap-2 mt-5"
            >
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt.label}
                  onClick={() => handleQuickPrompt(prompt.vibe)}
                  disabled={isForging}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3.5 py-2",
                    "border border-white/[0.1] bg-white/[0.04]",
                    "text-white/70 text-xs font-medium",
                    "hover:bg-white hover:text-black hover:border-white/10",
                    "transition-all duration-200",
                    "disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer",
                  )}
                >
                  {prompt.icon}
                  {prompt.label}
                </button>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Local Design Vault Section */}
        {savedThemes && savedThemes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="w-full max-w-4xl px-6 pb-24"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                My Design Vault
              </h2>
              <span className="text-[10px] font-mono text-white/30">
                {savedThemes.length} saved {savedThemes.length === 1 ? "design" : "designs"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedThemes.map((saved) => (
                <div
                  key={saved.name}
                  className="group relative rounded-xl border border-white/[0.06] bg-black/60 backdrop-blur-md hover:bg-white/[0.02] hover:border-white/15 p-4 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Header info */}
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-sm font-bold text-white group-hover:text-white transition-colors truncate max-w-[170px]" title={saved.name}>
                        {saved.name}
                      </h3>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-white/40 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                        {saved.layout?.template || "generic"}
                      </span>
                    </div>
                    <p className="text-[10px] text-white/40 font-mono italic mb-4 line-clamp-1">
                      "{saved.layout?.style || "custom aesthetic"}"
                    </p>
                  </div>

                  {/* Visual preview: swatches */}
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-1">
                      {Object.entries(saved.colors || {}).slice(0, 4).map(([key, color]) => (
                        <div
                          key={key}
                          className="w-3.5 h-3.5 rounded-full border border-black shadow-sm"
                          style={{ backgroundColor: color }}
                          title={`${key}: ${color}`}
                        />
                      ))}
                    </div>

                    {/* Load button */}
                    <button
                      onClick={() => setTheme(saved)}
                      className="ml-auto text-[9px] font-bold uppercase tracking-wider text-black bg-white hover:bg-white/90 active:scale-95 px-2.5 py-1.5 rounded transition-all cursor-pointer"
                    >
                      Load
                    </button>

                    {/* Delete button */}
                    <button
                      onClick={() => deleteThemeFromVault(saved.name)}
                      className="text-[9px] font-bold uppercase tracking-wider text-white/40 hover:text-red-400 active:scale-95 px-2 py-1.5 rounded transition-all cursor-pointer"
                      title="Delete design"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
