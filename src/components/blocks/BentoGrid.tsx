"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface BentoItem {
  title: string;
  description: string;
  metric?: string;
  imageKeyword?: string;
}

interface BentoGridProps {
  theme: DesignTheme;
  content: {
    label?: string;
    items: BentoItem[];
  };
}

export default function BentoGrid({ theme, content }: BentoGridProps) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const hf = theme.typography.headingFont;

  const items = content.items || [];

  return (
    <section className="px-6 md:px-12 py-24 md:py-32" style={{ backgroundColor: c.background }}>
      <div className="max-w-[1400px] mx-auto">
        {content.label && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: dur, ease }}
            className="flex items-center justify-between mb-12 md:mb-20"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase font-bold" style={{ color: alpha(c.foreground, 0.3) }}>
              {content.label}
            </p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {items.map((item, i) => {
            // Asymmetric bento sizing
            const isLarge = i % 3 === 0;
            const span = isLarge ? "md:col-span-8" : "md:col-span-4";
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: dur * 1.5, ease, delay: stagger(i, 0.1) }}
                className={`${span} group relative overflow-hidden flex flex-col justify-end p-8 md:p-10 min-h-[400px] md:min-h-[500px]`}
                style={{ 
                  backgroundColor: c.surface, 
                  borderRadius: r,
                  border: `1px solid ${c.border}` 
                }}
              >
                {/* Optional Image Background */}
                {item.imageKeyword && (
                  <div className="absolute inset-0 z-0">
                    <GenerativePlaceholder
                      colors={c}
                      variant="editorial"
                      seed={i * 42}
                      keyword={item.imageKeyword}
                      className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 opacity-60"
                    />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.surface} 10%, transparent)` }} />
                  </div>
                )}

                <div className="relative z-10 mt-auto">
                  {item.metric && (
                    <span 
                      className="inline-block text-[9px] tracking-[0.3em] uppercase px-3 py-1.5 font-bold mb-6"
                      style={{ 
                        backgroundColor: alpha(c.foreground, 0.1), 
                        color: c.foreground, 
                        backdropFilter: "blur(8px)", 
                        borderRadius: "4px" 
                      }}
                    >
                      {item.metric}
                    </span>
                  )}
                  
                  <h3 
                    className="text-2xl md:text-3xl font-bold tracking-tight mb-3" 
                    style={{ fontFamily: hf, color: c.foreground }}
                  >
                    {item.title}
                  </h3>
                  
                  <p 
                    className="text-xs md:text-sm leading-[1.6]" 
                    style={{ color: alpha(c.foreground, 0.6) }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
