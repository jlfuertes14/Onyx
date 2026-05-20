"use client";

import React from "react";
import { DesignTheme } from "@/lib/theme/store";
import { alpha } from "@/lib/theme/utils";

interface FooterColumn {
  title: string;
  links: string[];
}

interface FooterMinimalProps {
  theme: DesignTheme;
  content: {
    columns?: FooterColumn[];
    copyright?: string;
    description?: string;
  };
}

export default function FooterMinimal({ theme, content }: FooterMinimalProps) {
  const c = theme.colors;
  const hf = theme.typography.headingFont;

  const columns = content.columns || [
    { title: "Navigation", links: ["Home", "About", "Services"] },
    { title: "Social", links: ["Twitter", "Instagram", "LinkedIn"] },
  ];

  return (
    <footer className="px-6 md:px-12 py-16 md:py-24" style={{ backgroundColor: c.background, borderTop: `1px solid ${c.border}` }}>
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
          <div className="col-span-1 md:col-span-4">
            <span 
              className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase" 
              style={{ fontFamily: hf, color: c.foreground }}
            >
              {theme.name}
            </span>
            {content.description && (
              <p 
                className="text-xs leading-[1.7] mt-4 max-w-xs" 
                style={{ color: alpha(c.foreground, 0.4) }}
              >
                {content.description}
              </p>
            )}
          </div>
          
          <div className="col-span-1 md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {columns.map((col, idx) => (
              <div key={idx} className="space-y-6">
                <p 
                  className="text-[10px] tracking-[0.3em] uppercase font-bold" 
                  style={{ color: alpha(c.foreground, 0.3) }}
                >
                  {col.title}
                </p>
                <div className="space-y-3">
                  {col.links.map(link => (
                    <p 
                      key={link} 
                      className="text-xs cursor-pointer hover:opacity-100 transition-opacity"
                      style={{ color: alpha(c.foreground, 0.6) }}
                    >
                      {link}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8" style={{ borderTop: `1px solid ${c.border}` }}>
          <span className="text-[10px]" style={{ color: alpha(c.foreground, 0.3) }}>
            {content.copyright || `© ${new Date().getFullYear()} ${theme.name}. All rights reserved.`}
          </span>
          <span className="text-[10px] font-mono mt-4 md:mt-0" style={{ color: alpha(c.foreground, 0.2) }}>
            {theme.motion.easing}
          </span>
        </div>
      </div>
    </footer>
  );
}
