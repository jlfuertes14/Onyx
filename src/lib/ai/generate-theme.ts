"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { DESIGN_SYSTEM_PROMPT } from "./prompts";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite" }); // Or 3.1-flash-lite if available in SDK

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

    return theme;
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("Failed to forge design system. Please check your vibe and try again.");
  }
}
