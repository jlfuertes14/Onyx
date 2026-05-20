"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, alpha } from "@/lib/theme/utils";

interface ContactSectionProps {
  theme: DesignTheme;
  content: {
    headline: string;
    email: string;
    phone?: string;
  };
}

export default function ContactSection({ theme, content }: ContactSectionProps) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;

  return (
    <section className="py-24 md:py-40 px-6 md:px-12" style={{ backgroundColor: c.background }}>
      <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row gap-16 md:gap-24">
        
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: dur, ease }}
          className="w-full md:w-1/2"
        >
          <h2 
            className="text-5xl md:text-7xl font-medium tracking-tight mb-8"
            style={{ fontFamily: hf, color: c.foreground }}
          >
            {content.headline}
          </h2>
          
          <div className="space-y-4">
            <a 
              href={`mailto:${content.email}`}
              className="block text-xl md:text-2xl hover:opacity-70 transition-opacity"
              style={{ fontFamily: bf, color: c.foreground }}
            >
              {content.email}
            </a>
            {content.phone && (
              <a 
                href={`tel:${content.phone}`}
                className="block text-xl md:text-2xl hover:opacity-70 transition-opacity"
                style={{ fontFamily: bf, color: c.foreground }}
              >
                {content.phone}
              </a>
            )}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: dur, ease }}
          className="w-full md:w-1/2"
        >
          <form className="flex flex-col gap-10" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full bg-transparent border-b pb-4 text-lg focus:outline-none transition-colors border-[color:var(--b-color)] focus:border-[color:var(--f-color)]"
                style={{ 
                  '--b-color': alpha(c.border, 0.5), 
                  '--f-color': c.foreground,
                  color: c.foreground, 
                  fontFamily: bf 
                } as React.CSSProperties}
              />
            </div>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-transparent border-b pb-4 text-lg focus:outline-none transition-colors border-[color:var(--b-color)] focus:border-[color:var(--f-color)]"
                style={{ 
                  '--b-color': alpha(c.border, 0.5), 
                  '--f-color': c.foreground,
                  color: c.foreground, 
                  fontFamily: bf 
                } as React.CSSProperties}
              />
            </div>
            <div className="relative">
              <textarea 
                placeholder="Message" 
                rows={4}
                className="w-full bg-transparent border-b pb-4 text-lg focus:outline-none transition-colors resize-none border-[color:var(--b-color)] focus:border-[color:var(--f-color)]"
                style={{ 
                  '--b-color': alpha(c.border, 0.5), 
                  '--f-color': c.foreground,
                  color: c.foreground, 
                  fontFamily: bf 
                } as React.CSSProperties}
              />
            </div>
            <button 
              type="button"
              className="mt-4 py-6 px-8 text-sm font-bold tracking-[0.2em] uppercase transition-transform active:scale-[0.98]"
              style={{ backgroundColor: c.foreground, color: c.background, borderRadius: r, fontFamily: bf }}
            >
              Submit Inquiry
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
