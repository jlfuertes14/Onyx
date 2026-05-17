import { useEffect } from "react";

export function parseEasing(str: string): [number, number, number, number] {
  const m = str.match(/cubic-bezier\(([^)]+)\)/);
  if (m) return m[1].split(",").map((v) => parseFloat(v.trim())) as [number, number, number, number];
  return [0.23, 1, 0.32, 1];
}

export function useDynamicFont(heading: string, body: string) {
  useEffect(() => {
    const id = "onyx-dynamic-fonts";
    const existing = document.getElementById(id);
    if (existing) existing.remove();
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    const families = [heading, body]
      .filter(Boolean)
      .map((f) => `family=${encodeURIComponent(f)}:wght@300;400;500;600;700;800;900`)
      .join("&");
    link.href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
    document.head.appendChild(link);
  }, [heading, body]);
}

export function stagger(i: number, base = 0.07): number {
  return i * base;
}

export function alpha(hex: string, opacity: number): string {
  // Convert hex + opacity into rgba
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}
