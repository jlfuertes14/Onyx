"use client";

import React from "react";
import { motion } from "framer-motion";
import { DesignTheme } from "@/lib/theme/store";
import { parseEasing, stagger, alpha } from "@/lib/theme/utils";
import GenerativePlaceholder from "@/components/ui/GenerativePlaceholder";

interface ProductGalleryProps {
  theme: DesignTheme;
  content: {
    headline?: string;
    products: {
      name: string;
      price: string;
      keyword: string;
    }[];
  };
}

export default function ProductGallery({ theme, content }: ProductGalleryProps) {
  const ease = parseEasing(theme.motion.easing);
  const dur = theme.motion.duration.standard / 1000;
  const c = theme.colors;
  const r = theme.aesthetics.radius;
  const hf = theme.typography.headingFont;
  const bf = theme.typography.bodyFont;

  return (
    <section className="py-24 md:py-32 px-6 md:px-12" style={{ backgroundColor: c.background }}>
      <div className="max-w-[1400px] mx-auto">
        {content.headline && (
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: dur, ease }}
            className="text-4xl md:text-6xl font-medium tracking-tight mb-16"
            style={{ fontFamily: hf, color: c.foreground }}
          >
            {content.headline}
          </motion.h2>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {content.products.map((product, i) => {
            const lastWord = product.name.split(" ").pop() || "";
            const smartFallback = lastWord.length > 2 ? lastWord : product.name;
            const siteContext = theme.content.hero.badge || theme.name;
            const finalKeyword = product.keyword || (theme.content as any).imageKeywords?.products?.[i] || smartFallback || siteContext;

            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: dur, ease, delay: stagger(i) }}
                className="group cursor-pointer flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
                tabIndex={0}
                style={{ '--tw-ring-color': c.accent } as React.CSSProperties}
              >
                <div 
                  className="relative aspect-[3/4] w-full overflow-hidden mb-6"
                  style={{ borderRadius: r }}
                >
                  <div 
                    className="absolute inset-0 bg-black/5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                    style={{ mixBlendMode: 'multiply' }} 
                  />
                  <motion.div 
                    className="w-full h-full"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: dur * 2, ease }}
                  >
                    <GenerativePlaceholder
                      colors={c}
                      variant="product"
                      seed={i * 100}
                      keyword={finalKeyword}
                      className="w-full h-full"
                    />
                  </motion.div>
                  
                  {/* Debug Keyword */}
                  <div className="absolute top-2 left-2 z-20 text-[10px] bg-black/50 text-white/70 px-1 rounded">
                    KW: {finalKeyword || "NONE"}
                  </div>
                  
                  {/* Impeccable Detail: Add a subtle overlay badge on hover */}
                  <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                    <div 
                      className="px-3 py-1 text-xs tracking-widest uppercase font-bold"
                      style={{ backgroundColor: c.background, color: c.foreground, borderRadius: r, fontFamily: bf }}
                    >
                      View
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-baseline px-1">
                  <h3 
                    className="text-lg md:text-xl font-medium"
                    style={{ fontFamily: hf, color: c.foreground }}
                  >
                    {product.name}
                  </h3>
                  <span 
                    className="text-sm font-medium tracking-wide"
                    style={{ fontFamily: bf, color: alpha(c.foreground, 0.6) }}
                  >
                    {product.price}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
