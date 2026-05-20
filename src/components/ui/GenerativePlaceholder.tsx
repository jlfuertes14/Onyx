"use client";

import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { alpha } from "@/lib/theme/utils";
import { searchPexelsImage, getPexelsUrl, hasPexelsKey } from "@/lib/pexels";

/**
 * CSS-only generative art placeholders driven by theme tokens.
 * When a `keyword` prop is provided and a Pexels API key exists,
 * a real photo fades in on top of the CSS art as progressive enhancement.
 */

type Variant = "hero" | "product" | "landscape" | "abstract" | "portrait" | "editorial";

interface Props {
  colors: {
    primary: string;
    accent: string;
    background: string;
    foreground: string;
    surface: string;
  };
  variant?: Variant;
  seed?: number;
  keyword?: string;                        // Pexels search query
  orientation?: "landscape" | "portrait";  // Image orientation
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

// Deterministic pseudo-random from seed
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Noise SVG filter — uses unique ID to avoid collisions between instances
let noiseIdCounter = 0;
const NoiseSVG = () => {
  const filterId = useMemo(() => `onyx-noise-${noiseIdCounter++}`, []);
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.035]" xmlns="http://www.w3.org/2000/svg">
      <filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  );
};

// ─── Pexels Image Overlay ─────────────────────────────────────────────────────

function PexelsOverlay({ keyword, variant = "abstract", orientation = "landscape", seed = 0 }: { keyword?: string; variant?: Variant; orientation?: "landscape" | "portrait"; seed?: number }) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [photographer, setPhotographer] = useState<string>("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const defaultKeywords: Record<Variant, string> = {
      hero: "architecture",
      product: "product",
      landscape: "landscape",
      abstract: "abstract",
      portrait: "portrait",
      editorial: "magazine",
    };
    let cancelled = false;

    const fetchImage = async () => {
      const query = keyword || defaultKeywords[variant] || "abstract";
      console.log("[PexelsOverlay] Fetching image for query:", query);
      if (!hasPexelsKey()) {
        console.log("[PexelsOverlay] No Pexels key found in environment!");
        return;
      }

      let photo = await searchPexelsImage(query, orientation, 15, seed);
      console.log("[PexelsOverlay] Initial search success:", !!photo);
      if (cancelled) return;

      if (!photo && keyword) {
        const fallbackQuery = defaultKeywords[variant] || "abstract";
        console.log("[PexelsOverlay] Specific keyword failed. Trying fallback:", fallbackQuery);
        photo = await searchPexelsImage(fallbackQuery, orientation, 15, seed);
        console.log("[PexelsOverlay] Fallback search success:", !!photo);
        if (cancelled) return;
      }

      if (photo) {
        setImageUrl(getPexelsUrl(photo, "large"));
        setPhotographer(photo.photographer);
      }
    };

    fetchImage();

    return () => { cancelled = true; };
  }, [keyword, orientation]);

  if (!imageUrl) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="absolute inset-0 z-[1]"
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={keyword}
          onLoad={() => setLoaded(true)}
          className="w-full h-full object-cover"
          style={{ position: "absolute", inset: 0 }}
          loading="lazy"
        />
        {/* Subtle darkening overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
        {/* Pexels attribution — required by ToS */}
        {loaded && photographer && (
          <div className="absolute bottom-2 right-2 z-10 flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] bg-black/40 text-white/50 backdrop-blur-sm">
            📷 {photographer} · Pexels
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Generative Art Variants ──────────────────────────────────────────────────

function HeroVariant({ colors, seed = 1 }: Pick<Props, "colors" | "seed">) {
  const rng = seededRandom(seed);
  const orbs = Array.from({ length: 3 }, (_, i) => ({
    x: 20 + rng() * 60, y: 20 + rng() * 60,
    size: 200 + rng() * 300,
    color: i === 0 ? colors.primary : i === 1 ? colors.accent : colors.primary,
    opacity: 0.12 + rng() * 0.1,
  }));
  return (
    <>
      <div className="absolute inset-0" style={{ backgroundColor: colors.surface }} />
      {orbs.map((orb, i) => (
        <motion.div key={i}
          className="absolute rounded-full blur-[80px] pointer-events-none"
          style={{ left: `${orb.x}%`, top: `${orb.y}%`, width: orb.size, height: orb.size, backgroundColor: orb.color, opacity: orb.opacity, transform: "translate(-50%, -50%)" }}
          animate={{ x: [0, (i % 2 === 0 ? 20 : -20), 0], y: [0, (i % 2 === 0 ? -15 : 15), 0] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <NoiseSVG />
    </>
  );
}

function ProductVariant({ colors, seed = 1 }: Pick<Props, "colors" | "seed">) {
  const rng = seededRandom(seed);
  const angle = 135 + rng() * 40;
  const stripPos = 40 + rng() * 25;
  return (
    <>
      <div className="absolute inset-0" style={{ background: `linear-gradient(${angle}deg, ${colors.surface} 0%, ${alpha(colors.primary, 0.15)} 50%, ${colors.surface} 100%)` }} />
      <div className="absolute inset-0 overflow-hidden">
        {/* Thicker strip */}
        <div className="absolute w-[200%] h-[2px] origin-center" style={{ top: `${stripPos}%`, left: "-50%", backgroundColor: alpha(colors.primary, 0.3), transform: `rotate(${-15 + rng() * 10}deg)` }} />
        {/* Added a subtle large glowing orb */}
        <div className="absolute w-1/2 h-1/2 rounded-full blur-[60px] opacity-20" style={{ backgroundColor: colors.accent, left: `${rng() * 50}%`, top: `${rng() * 50}%` }} />
      </div>
      <div className="absolute bottom-0 right-0 w-1/3 h-1/4" style={{ background: `linear-gradient(135deg, transparent 0%, ${alpha(colors.primary, 0.2)} 100%)` }} />
      {/* Thicker circle border */}
      <div className="absolute rounded-full border-2" style={{ width: "35%", aspectRatio: "1", left: `${15 + rng() * 20}%`, top: `${20 + rng() * 30}%`, borderColor: alpha(colors.accent, 0.25) }} />
      <NoiseSVG />
    </>
  );
}

function LandscapeVariant({ colors, seed = 1 }: Pick<Props, "colors" | "seed">) {
  const rng = seededRandom(seed);
  const horizonPos = 50 + rng() * 20;
  return (
    <>
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${alpha(colors.primary, 0.08)} 0%, ${colors.surface} ${horizonPos}%, ${alpha(colors.accent, 0.05)} 100%)` }} />
      <div className="absolute w-full h-[1px]" style={{ top: `${horizonPos}%`, backgroundColor: alpha(colors.foreground, 0.06) }} />
      <div className="absolute w-2/3 h-24 blur-[60px] opacity-20 left-1/2 -translate-x-1/2" style={{ top: `${horizonPos - 8}%`, backgroundColor: colors.primary }} />
      {[0, 1, 2].map(i => (
        <div key={i} className="absolute w-full" style={{ top: `${horizonPos + 5 + i * 12}%`, height: `${30 - i * 5}%`, backgroundColor: alpha(colors.surface, 0.5 + i * 0.2), borderTop: `1px solid ${alpha(colors.foreground, 0.03 + i * 0.01)}` }} />
      ))}
      <NoiseSVG />
    </>
  );
}

function AbstractVariant({ colors, seed = 1 }: Pick<Props, "colors" | "seed">) {
  const rng = seededRandom(seed);
  const shapes = Array.from({ length: 4 }, (_, i) => ({
    type: rng() > 0.5 ? "rect" : "circle", x: rng() * 80, y: rng() * 80,
    size: 15 + rng() * 30, color: i % 2 === 0 ? colors.primary : colors.accent,
    opacity: 0.06 + rng() * 0.1, rotation: rng() * 45,
  }));
  return (
    <>
      <div className="absolute inset-0" style={{ backgroundColor: colors.surface }} />
      <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(${alpha(colors.foreground, 0.03)} 1px, transparent 1px), linear-gradient(90deg, ${alpha(colors.foreground, 0.03)} 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
      {shapes.map((shape, i) => (
        <div key={i} className="absolute" style={{ left: `${shape.x}%`, top: `${shape.y}%`, width: `${shape.size}%`, aspectRatio: "1", backgroundColor: alpha(shape.color, shape.opacity), borderRadius: shape.type === "circle" ? "50%" : "0", transform: `rotate(${shape.rotation}deg)`, border: i % 2 === 0 ? `1px solid ${alpha(shape.color, 0.15)}` : "none" }} />
      ))}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12">
        <div className="absolute top-1/2 left-0 w-full h-[1px]" style={{ backgroundColor: alpha(colors.accent, 0.2) }} />
        <div className="absolute left-1/2 top-0 h-full w-[1px]" style={{ backgroundColor: alpha(colors.accent, 0.2) }} />
      </div>
      <NoiseSVG />
    </>
  );
}

function PortraitVariant({ colors }: Pick<Props, "colors" | "seed">) {
  return (
    <>
      <div className="absolute inset-0" style={{ backgroundColor: colors.surface }} />
      <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 45%, ${alpha(colors.primary, 0.1)} 0%, transparent 60%)` }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55%] aspect-square rounded-full border" style={{ borderColor: alpha(colors.foreground, 0.06) }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] aspect-square rounded-full" style={{ background: `linear-gradient(135deg, ${alpha(colors.primary, 0.12)} 0%, ${alpha(colors.accent, 0.08)} 100%)` }} />
      <div className="absolute top-[28%] right-[28%] w-3 h-3 rounded-full" style={{ backgroundColor: alpha(colors.accent, 0.3) }} />
      <NoiseSVG />
    </>
  );
}

function EditorialVariant({ colors, seed = 1 }: Pick<Props, "colors" | "seed">) {
  const rng = seededRandom(seed);
  return (
    <>
      <div className="absolute inset-0" style={{ backgroundColor: colors.surface }} />
      <div className="absolute font-black leading-none pointer-events-none select-none" style={{ fontFamily: "system-ui", fontSize: "clamp(200px, 40vw, 400px)", color: alpha(colors.primary, 0.04), top: "-10%", right: "-5%", lineHeight: 0.85 }}>
        {String.fromCharCode(65 + Math.floor(rng() * 26))}
      </div>
      <div className="absolute left-[8%] right-[8%] h-[1px]" style={{ top: "35%", backgroundColor: alpha(colors.foreground, 0.08) }} />
      <div className="absolute left-[8%] top-[28%] text-[9px] tracking-[0.3em] uppercase font-bold" style={{ color: alpha(colors.foreground, 0.15) }}>
        {String(seed).padStart(2, "0")}
      </div>
      <div className="absolute bottom-[12%] left-[8%] w-[35%] h-[25%] rounded-sm" style={{ backgroundColor: alpha(colors.primary, 0.08) }} />
      <NoiseSVG />
    </>
  );
}

const VARIANTS: Record<Variant, React.FC<Pick<Props, "colors" | "seed">>> = {
  hero: HeroVariant,
  product: ProductVariant,
  landscape: LandscapeVariant,
  abstract: AbstractVariant,
  portrait: PortraitVariant,
  editorial: EditorialVariant,
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function GenerativePlaceholder({
  colors,
  variant = "abstract",
  seed = 1,
  keyword,
  orientation = "landscape",
  className = "",
  style = {},
  children,
}: Props) {
  const VariantComponent = VARIANTS[variant];
  const stableSeed = useMemo(() => seed, [seed]);

  return (() => {
    // Detect if caller wants absolute positioning — use inline style to avoid
    // Tailwind's `relative` vs `absolute` CSS cascade conflict
    const isAbsolute = className.includes("absolute") || className.includes("inset-0");
    // Strip position classes from className — we control position via inline style
    const cleanClass = className
      .replace(/\babsolute\b/g, "")
      .replace(/\brelative\b/g, "")
      .trim();

    return (
      <div
        className={`overflow-hidden ${cleanClass}`}
        style={{
          position: isAbsolute ? "absolute" : "relative",
          inset: isAbsolute ? 0 : undefined,
          ...style,
        }}
      >
        {/* Inner positioning context for variant children */}
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Layer 1: CSS generative art (always renders instantly) */}
          <VariantComponent colors={colors} seed={stableSeed} />

          {/* Layer 2: Pexels photo (progressive enhancement, fades in when loaded) */}
          <PexelsOverlay keyword={keyword} variant={variant} orientation={orientation} seed={seed} />

          {/* Layer 3: Content overlay */}
          {children && <div className="relative z-10">{children}</div>}
        </div>
      </div>
    );
  })();
}
