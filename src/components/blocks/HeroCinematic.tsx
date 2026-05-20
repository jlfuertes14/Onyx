"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface HeroCinematicProps {
  theme: DesignTheme;
  content: {
    headline: string;
    subheadline?: string;
    badge?: string;
    cta1?: string;
    cta2?: string;
    imageKeyword?: string;
  };
}

export default function HeroCinematic({ theme, content }: HeroCinematicProps) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const hf = theme.typography.headingFont;

  return (
    <section className="relative h-screen flex items-end overflow-hidden" style={{ backgroundColor: c.background }}>
      {/* Background Generative Art */}
      <GenerativePlaceholder
        colors={c}
        variant="hero"
        seed={42}
        keyword={content.imageKeyword || theme.content.imageKeywords?.hero}
        className="absolute inset-0"
      />
      
      {/* Ambient gradient fade to merge into next section */}
      <div 
        className="absolute bottom-0 left-0 w-full h-[60%] pointer-events-none"
        style={{ background: `linear-gradient(to top, ${c.background}, transparent)` }} 
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pb-24 w-full">
        <div className="grid grid-cols-12 gap-6 items-end">
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur * 1.5, ease, delay: stagger(0) }}
            className="col-span-12 md:col-span-7 flex flex-col justify-end"
          >
            {content.badge && (
              <span 
                className="text-[10px] tracking-[0.4em] uppercase font-bold mb-6 block"
                style={{ color: c.accent }}
              >
                {content.badge}
              </span>
            )}
            <h1 
              className="font-black leading-[0.88] tracking-[-0.03em] max-w-4xl"
              style={{ fontFamily: hf, fontSize: "clamp(3.5rem, 8vw, 7.5rem)", color: c.foreground }}
            >
              {content.headline}
            </h1>
          </motion.div>

          {content.subheadline && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur * 1.5, ease, delay: stagger(1) }}
              className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col justify-end pb-3"
            >
              <p 
                className="text-sm md:text-base leading-[1.6] mb-8"
                style={{ color: alpha(c.foreground, 0.5) }}
              >
                {content.subheadline}
              </p>
              
              {(content.cta1 || content.cta2) && (
                <div className="flex items-center gap-5">
                  {content.cta1 && (
                    <button 
                      className="text-[10px] font-bold tracking-[0.2em] uppercase px-8 h-12 transition-transform active:scale-[0.98]"
                      style={{ backgroundColor: c.foreground, color: c.background, borderRadius: r }}
                    >
                      {content.cta1}
                    </button>
                  )}
                  {content.cta2 && (
                    <button 
                      className="text-[10px] font-bold tracking-[0.2em] uppercase transition-all group"
                      style={{ color: alpha(c.foreground, 0.6) }}
                    >
                      {content.cta2}
                      <span className="inline-block ml-2 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">→</span>
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
