"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface FeatureShowcaseProps {
  theme: DesignTheme;
  content: {
    features: {
      title: string;
      description: string;
      keyword: string;
    }[];
  };
}

export default function FeatureShowcase({ theme, content }: FeatureShowcaseProps) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;

  return (
    <section className="py-24 md:py-32 px-6 md:px-12" style={{ backgroundColor: c.background }}>
      <div className="max-w-[1200px] mx-auto space-y-32 md:space-y-48">
        {content.features.map((feature, i) => {
          const isEven = i % 2 === 0;
          return (
            <div 
              key={i} 
              className={`flex flex-col gap-12 md:gap-20 items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <motion.div 
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: dur, ease }}
                className="w-full md:w-1/2"
              >
                <div 
                  className="relative aspect-square w-full overflow-hidden"
                  style={{ borderRadius: r }}
                >
                  <GenerativePlaceholder
                    colors={c}
                    variant="abstract"
                    seed={i * 200}
                    keyword={feature.keyword}
                    className="w-full h-full"
                  />
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: dur, ease, delay: stagger(1) }}
                className="w-full md:w-1/2 flex flex-col justify-center"
              >
                <h3 
                  className="text-3xl md:text-5xl font-medium tracking-tight mb-6"
                  style={{ fontFamily: hf, color: c.foreground }}
                >
                  {feature.title}
                </h3>
                <p 
                  className="text-lg md:text-xl leading-relaxed"
                  style={{ color: alpha(c.foreground, 0.6), fontFamily: bf }}
                >
                  {feature.description}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
