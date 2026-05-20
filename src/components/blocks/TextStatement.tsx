"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, alpha } from "@/lib/theme/utils";

interface TextStatementProps {
  theme: DesignTheme;
  content: {
    statement: string;
    label?: string;
    author?: string;
    role?: string;
  };
}

export default function TextStatement({ theme, content }: TextStatementProps) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const hf = theme.typography.headingFont;

  return (
    <section className="px-6 md:px-12 py-32 md:py-48" style={{ backgroundColor: c.background }}>
      <div className="max-w-[1100px] mx-auto text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: dur * 1.5, ease }}
        >
          {content.label && (
            <p 
              className="text-[9px] md:text-[10px] tracking-[0.4em] uppercase font-bold mb-10" 
              style={{ color: c.accent }}
            >
              {content.label}
            </p>
          )}

          <p 
            className="font-medium leading-[1.3] tracking-[-0.01em]"
            style={{ 
              fontFamily: hf, 
              color: alpha(c.foreground, 0.9), 
              fontSize: "clamp(1.5rem, 4vw, 3.2rem)" 
            }}
          >
            {content.statement}
          </p>

          {(content.author || content.role) && (
            <div className="mt-12 space-y-1">
              {content.author && (
                <p className="text-xs md:text-sm font-bold tracking-wide" style={{ color: c.foreground }}>
                  {content.author}
                </p>
              )}
              {content.role && (
                <p className="text-[10px] md:text-xs tracking-wider" style={{ color: alpha(c.foreground, 0.4) }}>
                  {content.role}
                </p>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
