"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";

interface MetricDisplayProps {
  theme: DesignTheme;
  content: {
    metrics: {
      value: string;
      label: string;
    }[];
  };
}

export default function MetricDisplay({ theme, content }: MetricDisplayProps) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;

  return (
    <section className="py-24 md:py-32 px-6 md:px-12" style={{ backgroundColor: c.background }}>
      <div className="max-w-[1400px] mx-auto border-t" style={{ borderColor: alpha(c.border, 0.4) }}>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x" style={{ borderColor: alpha(c.border, 0.4) }}>
          {content.metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: dur, ease, delay: stagger(i) }}
              className="py-16 md:py-20 md:px-12 flex flex-col items-center md:items-start text-center md:text-left"
            >
              <h3 
                className="font-medium tracking-tighter mb-4"
                style={{ 
                  fontFamily: hf, 
                  color: c.foreground,
                  fontSize: "clamp(4rem, 8vw, 8rem)",
                  lineHeight: 1
                }}
              >
                {metric.value}
              </h3>
              <p 
                className="text-sm md:text-base font-bold uppercase tracking-[0.2em]"
                style={{ color: alpha(c.foreground, 0.5), fontFamily: bf }}
              >
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
