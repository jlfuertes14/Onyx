"use client";

import { create } from "zustand";

// ─── Design Token Types ───────────────────────────────────────────────────────

export interface DesignTheme {
  name: string;
  layout: {
    template: "portfolio" | "saas" | "ecommerce" | "agency" | "startup" | "editorial" | "restaurant" | "realestate" | "event" | "education" | "healthcare" | "nonprofit" | "photography" | "legal" | "community" | "docs" | "productlaunch" | "music" | "generic" | "custom";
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
  pages?: {
    [route: string]: Block[];
  };
}

export type BlockType = 
  | "NavMinimal" 
  | "HeroCinematic" 
  | "BentoGrid" 
  | "TextStatement" 
  | "FooterMinimal"
  | "ProductGallery"
  | "PricingTable"
  | "FeatureShowcase"
  | "MetricDisplay"
  | "ContactSection";

export interface Block {
  id: string;
  type: BlockType;
  content: any;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export interface ConversationMessage {
  role: "user" | "model";
  content: string;
}

interface ThemeState {
  theme: DesignTheme | null;
  isForging: boolean;
  vibe: string;
  conversationHistory: ConversationMessage[];
  currentPage: string;
  savedThemes: DesignTheme[];
  setTheme: (theme: DesignTheme) => void;
  setIsForging: (isForging: boolean) => void;
  setVibe: (vibe: string) => void;
  addMessage: (message: ConversationMessage) => void;
  setCurrentPage: (page: string) => void;
  resetTheme: () => void;
  loadSavedThemes: () => void;
  saveThemeToVault: (theme: DesignTheme) => void;
  deleteThemeFromVault: (themeName: string) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: null,
  isForging: false,
  vibe: "",
  conversationHistory: [],
  currentPage: "home",
  savedThemes: [],
  setTheme: (theme) => set({ theme, currentPage: "home" }),
  setIsForging: (isForging) => set({ isForging }),
  setVibe: (vibe) => set({ vibe }),
  addMessage: (message) => set((state) => ({ conversationHistory: [...state.conversationHistory, message] })),
  setCurrentPage: (currentPage) => set({ currentPage }),
  resetTheme: () => set({ theme: null, isForging: false, vibe: "", conversationHistory: [], currentPage: "home" }),
  loadSavedThemes: () => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem("onyx_vault");
      if (stored) {
        set({ savedThemes: JSON.parse(stored) });
      }
    } catch (e) {
      console.error("Failed to load saved themes from localStorage", e);
    }
  },
  saveThemeToVault: (theme) => {
    if (typeof window === "undefined") return;
    set((state) => {
      const index = state.savedThemes.findIndex((t) => t.name === theme.name);
      let updated: DesignTheme[];
      if (index > -1) {
        updated = [...state.savedThemes];
        updated[index] = theme;
      } else {
        updated = [...state.savedThemes, theme];
      }
      try {
        localStorage.setItem("onyx_vault", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save theme to localStorage", e);
      }
      return { savedThemes: updated };
    });
  },
  deleteThemeFromVault: (themeName) => {
    if (typeof window === "undefined") return;
    set((state) => {
      const updated = state.savedThemes.filter((t) => t.name !== themeName);
      try {
        localStorage.setItem("onyx_vault", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to delete theme from localStorage", e);
      }
      return { savedThemes: updated };
    });
  },
}));
