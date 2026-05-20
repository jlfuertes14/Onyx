"use client";

import React, { useEffect, useState } from "react";
import { codeToHtml } from "shiki";
import { useThemeStore } from "@/lib/theme/store";
import { serializeThemeToCode } from "@/lib/theme/code-serializer";
import { Copy, Check } from "lucide-react";

export default function CodeViewer() {
  const { theme } = useThemeStore();
  const [html, setHtml] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const code = theme ? serializeThemeToCode(theme) : "";

  useEffect(() => {
    async function highlight() {
      if (!code) return;
      try {
        const highlighted = await codeToHtml(code, {
          lang: "tsx",
          theme: "vitesse-dark",
        });
        setHtml(highlighted);
      } catch (error) {
        console.error("Shiki error:", error);
      }
    }
    highlight();
  }, [code]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!theme) return null;

  return (
    <div className="relative min-h-[calc(100vh-40px)] w-full bg-[#121212] overflow-auto p-8 pt-12 text-[13px] leading-relaxed">
      <div className="absolute top-4 right-8 flex gap-2">
        <button 
          onClick={handleCopy}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-md transition-colors font-medium text-xs uppercase tracking-wider"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy TSX"}
        </button>
      </div>
      {html ? (
        <div dangerouslySetInnerHTML={{ __html: html }} className="font-mono [&>pre]:!bg-transparent" />
      ) : (
        <div className="text-white/40 font-mono animate-pulse">Generating code representation...</div>
      )}
    </div>
  );
}
