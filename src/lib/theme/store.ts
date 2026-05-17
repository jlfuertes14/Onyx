"use client";

import { create } from "zustand";

// ─── Design Token Types ───────────────────────────────────────────────────────

export interface DesignTheme {
  name: string;
  layout: {
    template: "portfolio" | "saas" | "ecommerce" | "agency" | "startup" | "editorial" | "restaurant" | "realestate" | "event" | "education" | "healthcare" | "nonprofit" | "photography" | "legal" | "community" | "docs" | "productlaunch" | "music" | "generic";
    style: string;
  };
  colors: {
    background: string;
    foreground: string;
    primary: string;
    accent: string;
    surface: string;
    border: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    baseSize: number;
    scale: number;
  };
  motion: {
    easing: string;
    duration: { fast: number; standard: number; slow: number };
  };
  aesthetics: {
    radius: string;
    shadow: string;
    glassmorphism: boolean;
  };
  content: {
    hero: {
      badge: string;
      headline: string;
      subheadline: string;
      cta1: string;
      cta2: string;
      stats: { value: string; label: string }[];
    };
    sections: string[];
    techStack: string[];
    projects: {
      title: string;
      description: string;
      tech: string[];
      metric: string;
    }[];
    services: {
      icon: string;
      title: string;
      description: string;
    }[];
    testimonials: {
      name: string;
      role: string;
      company: string;
      quote: string;
    }[];
    contact: {
      headline: string;
      subheadline: string;
      cta: string;
    };
    features: {
      icon: string;
      title: string;
      description: string;
    }[];
    pricing: {
      name: string;
      price: string;
      period: string;
      description: string;
      features: string[];
      cta: string;
      highlighted: boolean;
    }[];
    imageKeywords?: {
      hero: string;
      products: string[];
      atmosphere: string;
    };
  };
}

// ─── Store ────────────────────────────────────────────────────────────────────

interface ThemeState {
  theme: DesignTheme | null;
  isForging: boolean;
  vibe: string;
  setTheme: (theme: DesignTheme) => void;
  setIsForging: (isForging: boolean) => void;
  setVibe: (vibe: string) => void;
  resetTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: null,
  isForging: false,
  vibe: "",
  setTheme: (theme) => set({ theme }),
  setIsForging: (isForging) => set({ isForging }),
  setVibe: (vibe) => set({ vibe }),
  resetTheme: () => set({ theme: null, isForging: false, vibe: "" }),
}));
