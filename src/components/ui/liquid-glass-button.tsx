"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Liquid Glass Button — adapted from background.md's LiquidButton.
 * Standalone implementation using native button + cn() utility.
 * No shadcn Button dependency required.
 */

function GlassFilter() {
  return (
    <svg className="hidden">
      <defs>
        <filter
          id="container-glass"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05 0.05"
            numOctaves="1"
            seed="1"
            result="turbulence"
          />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurredNoise"
            scale="70"
            xChannelSelector="R"
            yChannelSelector="B"
            result="displaced"
          />
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg" | "xl";
}

const SIZE_MAP = {
  sm: "h-8 px-4 text-xs",
  md: "h-9 px-4 py-2 text-sm",
  lg: "h-10 px-6 text-sm",
  xl: "h-12 px-8 text-sm",
};

export function LiquidButton({
  className,
  size = "xl",
  children,
  ...props
}: LiquidButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center gap-2 cursor-pointer",
        "whitespace-nowrap rounded-full font-medium transition-all duration-300",
        "hover:scale-105 active:scale-95",
        "bg-transparent text-white",
        SIZE_MAP[size],
        className,
      )}
      {...props}
    >
      {/* Outer glass shadow ring */}
      <div
        className={cn(
          "absolute top-0 left-0 z-0 h-full w-full rounded-full",
          "shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(0,0,0,0.9),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.85),inset_1px_1px_1px_-0.5px_rgba(0,0,0,0.6),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.6),inset_0_0_6px_6px_rgba(0,0,0,0.12),inset_0_0_2px_2px_rgba(0,0,0,0.06),0_0_12px_rgba(255,255,255,0.15)]",
          "dark:shadow-[0_0_8px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3.5px_rgba(255,255,255,0.09),inset_-3px_-3px_0.5px_-3.5px_rgba(255,255,255,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.6),inset_0_0_6px_6px_rgba(255,255,255,0.12),inset_0_0_2px_2px_rgba(255,255,255,0.06),0_0_12px_rgba(0,0,0,0.15)]",
          "transition-all",
        )}
      />

      {/* Glass filter backdrop */}
      <div
        className="absolute top-0 left-0 isolate -z-10 h-full w-full overflow-hidden rounded-full"
        style={{ backdropFilter: 'url("#container-glass")' }}
      />

      {/* Content */}
      <span className="pointer-events-none z-10 flex items-center justify-center gap-1.5">
        {children}
      </span>

      <GlassFilter />
    </button>
  );
}
