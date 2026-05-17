"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useThemeStore } from "@/lib/theme/store";
import LandingView from "@/components/landing/LandingView";
import ForgePanel from "@/components/forge/ForgePanel";
import PreviewPanel from "@/components/preview/PreviewPanel";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function Home() {
  const { theme, isForging } = useThemeStore();

  // Show forge layout when forging or when a theme exists
  const showForge = isForging || !!theme;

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
