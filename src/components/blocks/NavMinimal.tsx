"use client";

import React from "react";
import { motion } from "framer-motion";
import { useThemeStore, DesignTheme } from "@/lib/theme/store";
import { parseEasing } from "@/lib/theme/utils";

interface NavMinimalProps {
  theme: DesignTheme;
  content: {
    links: string[];
    logo?: string;
    actions?: string[];
  };
}

export default function NavMinimal({ theme, content }: NavMinimalProps) {
  const { currentPage, setCurrentPage } = useThemeStore();
  
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const hf = theme.typography.headingFont;

  const links = content.links || ["About", "Work", "Journal"];
  const actions = content.actions || ["Contact"];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: dur, ease }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 md:py-8 mix-blend-difference pointer-events-auto"
    >
      <div className="flex-1">
        <span className="text-sm font-bold tracking-[0.2em] uppercase text-white" style={{ fontFamily: hf }}>
          {content.logo || theme.name}
        </span>
      </div>

      <div className="hidden md:flex flex-1 justify-center gap-10 text-[11px] tracking-[0.2em] uppercase font-medium text-white/70">
        {links.map((link) => {
          const pageKey = link.toLowerCase();
          const isActive = currentPage === pageKey;
          return (
            <span 
              key={link} 
              onClick={() => {
                if (typeof setCurrentPage === "function") {
                  setCurrentPage(pageKey);
                } else {
                  console.warn("setCurrentPage is not available. Try refreshing the page.");
                }
              }}
              className={`cursor-pointer transition-colors duration-300 ${isActive ? "text-white" : "hover:text-white"}`}
            >
              {link}
            </span>
          );
        })}
      </div>

      <div className="flex flex-1 justify-end items-center gap-6 text-[11px] tracking-[0.15em] uppercase text-white/70">
        {actions.map((action) => (
          <span key={action} className="cursor-pointer hover:text-white transition-colors duration-300">
            {action}
          </span>
        ))}
      </div>
    </motion.nav>
  );
}
