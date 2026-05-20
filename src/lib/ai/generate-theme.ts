"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { DESIGN_SYSTEM_PROMPT, REFINE_PROMPT } from "./prompts";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite" }); // Or 3.1-flash-lite if available in SDK

function applyTemplateOverride(theme: any, vibe: string) {
  const lowerVibe = vibe.toLowerCase();
  if (!theme.layout) theme.layout = {};
  
  if (lowerVibe.includes("agency")) {
    theme.layout.template = "agency";
  } else if (lowerVibe.includes("portfolio")) {
    theme.layout.template = "portfolio";
  } else if (lowerVibe.includes("saas")) {
    theme.layout.template = "saas";
  } else if (lowerVibe.includes("ecommerce") || lowerVibe.includes("shop")) {
    theme.layout.template = "ecommerce";
  }
}

export async function generateTheme(vibe: string) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const prompt = DESIGN_SYSTEM_PROMPT.replace("{{VIBE}}", vibe);

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean up potential markdown code blocks in the response
    const jsonString = text.replace(/```json|```/g, "").trim();
    const theme = JSON.parse(jsonString);

    applyTemplateOverride(theme, vibe);

    return theme;
  } catch (error) {
    console.error("AI Generation Error:", error);
    
    // Fallback to Groq if key exists
    if (process.env.GROQ_API_KEY) {
      console.log("Attempting fallback with Groq...");
      try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" },
          }),
        });

        if (!response.ok) {
          throw new Error(`Groq API error: \${response.statusText}`);
        }

        const data = await response.json();
        const text = data.choices[0].message.content;
        const theme = JSON.parse(text);
        
        applyTemplateOverride(theme, vibe);
        
        return theme;
      } catch (groqError) {
        console.error("Groq Fallback Error:", groqError);
        throw new Error("Failed to forge design system with both Gemini and Groq.");
      }
    }

    throw new Error("Failed to forge design system. Please check your vibe and try again.");
  }
}

// Deep merge utility
const isObject = (item: any) => item && typeof item === 'object' && !Array.isArray(item);
const deepMerge = (target: any, source: any) => {
  let output = Object.assign({}, target);
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target)) Object.assign(output, { [key]: source[key] });
        else output[key] = deepMerge(target[key], source[key]);
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }
  return output;
};

export async function refineTheme(currentTheme: any, history: any[], vibe: string) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  // Ideally, we'd pass the history as a proper multi-turn conversation,
  // but for simplicity and JSON output focus, we'll embed the context in the prompt.
  const historyText = history.map(h => `${h.role}: ${h.content}`).join('\n');
  
  const prompt = REFINE_PROMPT
    .replace("{{CURRENT_THEME_JSON}}", JSON.stringify(currentTheme, null, 2))
    .replace("{{USER_MESSAGE}}", `Past context:\n${historyText}\n\nNew request: ${vibe}`);

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonString = text.replace(/```json|```/g, "").trim();
    const partialTheme = JSON.parse(jsonString);

    return deepMerge(currentTheme, partialTheme);
  } catch (error) {
    console.error("AI Refinement Error:", error);
    throw new Error("Failed to refine design system.");
  }
}
