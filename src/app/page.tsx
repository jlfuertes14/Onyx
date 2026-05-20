"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useThemeStore } from "@/lib/theme/store";
import { decompressTheme } from "@/lib/theme/compression";
import LandingView from "@/components/landing/LandingView";
import ForgePanel from "@/components/forge/ForgePanel";
import PreviewPanel from "@/components/preview/PreviewPanel";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function Home() {
  const { theme, isForging, setTheme, loadSavedThemes, setIsForging } = useThemeStore();
  const [isLoadingUrlTheme, setIsLoadingUrlTheme] = useState(true);

  // Load saved themes from localStorage on mount
  useEffect(() => {
    loadSavedThemes();
  }, [loadSavedThemes]);

  // Check URL query parameter on mount
  useEffect(() => {
    async function loadThemeFromUrl() {
      if (typeof window === "undefined") return;
      
      const params = new URLSearchParams(window.location.search);
      const urlTheme = params.get("theme");
      if (urlTheme) {
        setIsForging(true);
        try {
          const decompressed = await decompressTheme(urlTheme);
          if (decompressed) {
            setTheme(decompressed);
          }
        } catch (e) {
          console.error("Failed to decompress theme from URL:", e);
        } finally {
          setIsForging(false);
        }
      }
      setIsLoadingUrlTheme(false);
    }
    loadThemeFromUrl();
  }, [setTheme, setIsForging]);

  // Show forge layout when forging or when a theme exists
  const showForge = isForging || !!theme;

  if (isLoadingUrlTheme) {
    return (
      <div className="h-screen w-screen bg-black flex flex-col items-center justify-center gap-4">
        <div className="relative w-8 h-8">
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <div className="absolute inset-0 rounded-full border-t border-white/50 animate-spin" />
        </div>
        <p className="text-[10px] font-mono text-white/30 tracking-widest uppercase">
          Reconstituting shared vision...
        </p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {!showForge ? (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="h-screen w-screen"
        >
          <LandingView />
        </motion.div>
      ) : (
        <motion.div
          key="forge"
          initial={{ opacity: 0, scale: 1.01 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="h-screen w-screen bg-[#080808] flex overflow-hidden"
        >
          {/* Left: Forge Panel */}
          <ForgePanel />

          {/* Right: Full-page Preview */}
          <PreviewPanel />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
