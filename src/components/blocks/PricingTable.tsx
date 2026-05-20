"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";

interface PricingTableProps {
  theme: DesignTheme;
  content: {
    headline: string;
    subheadline?: string;
    tiers: {
      name: string;
      price: string;
      period: string;
      description: string;
      features: string[];
      cta: string;
      highlighted: boolean;
    }[];
  };
}

export default function PricingTable({ theme, content }: PricingTableProps) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;

  return (
    <section className="py-24 md:py-32 px-6 md:px-12" style={{ backgroundColor: c.background }}>
      <div className="max-w-[1200px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: dur, ease }}
          className="text-center mb-20"
        >
          <h2 
            className="text-4xl md:text-6xl font-medium tracking-tight mb-6"
            style={{ fontFamily: hf, color: c.foreground }}
          >
            {content.headline}
          </h2>
          {content.subheadline && (
            <p 
              className="text-lg md:text-xl max-w-2xl mx-auto"
              style={{ color: alpha(c.foreground, 0.6), fontFamily: bf }}
            >
              {content.subheadline}
            </p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {content.tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: dur, ease, delay: stagger(i) }}
              className="relative p-8 md:p-10 flex flex-col transition-transform duration-500 hover:-translate-y-2"
              style={{ 
                backgroundColor: tier.highlighted ? c.surface : 'transparent',
                borderColor: tier.highlighted ? c.border : alpha(c.border, 0.5),
                borderWidth: '1px',
                borderStyle: 'solid',
                borderRadius: r 
              }}
            >
              {tier.highlighted && (
                <div 
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-[10px] font-bold tracking-widest uppercase"
                  style={{ backgroundColor: c.foreground, color: c.background, borderRadius: r, fontFamily: bf }}
                >
                  Recommended
                </div>
              )}
              
              <h3 className="text-xl font-medium mb-2" style={{ fontFamily: hf, color: c.foreground }}>
                {tier.name}
              </h3>
              <p className="text-sm mb-8" style={{ color: alpha(c.foreground, 0.6), fontFamily: bf }}>
                {tier.description}
              </p>
              
              <div className="mb-10 flex items-baseline gap-1">
                <span className="text-4xl md:text-5xl font-medium tracking-tight" style={{ fontFamily: hf, color: c.foreground }}>
                  {tier.price}
                </span>
                <span className="text-sm font-medium" style={{ color: alpha(c.foreground, 0.5), fontFamily: bf }}>
                  {tier.period}
                </span>
              </div>
              
              <ul className="flex-1 space-y-4 mb-10">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm" style={{ color: c.foreground, fontFamily: bf }}>
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: c.accent }}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className="w-full py-4 px-6 text-xs font-bold tracking-widest uppercase transition-all"
                style={{ 
                  backgroundColor: tier.highlighted ? c.foreground : 'transparent',
                  color: tier.highlighted ? c.background : c.foreground,
                  border: `1px solid ${tier.highlighted ? 'transparent' : c.border}`,
                  borderRadius: r,
                  fontFamily: bf
                }}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
