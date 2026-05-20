import { DesignTheme } from "./store";

/**
 * Compresses a DesignTheme JSON object into a URL-safe Base64 string using CompressionStream.
 * Falls back to URI encoded JSON if CompressionStream is unavailable.
 */
export async function compressTheme(theme: DesignTheme): Promise<string> {
  if (typeof window === "undefined" || !window.CompressionStream) {
    return "raw_" + btoa(encodeURIComponent(JSON.stringify(theme)));
  }

  try {
    const jsonString = JSON.stringify(theme);
    const stream = new Blob([jsonString]).stream();
    const compressedStream = stream.pipeThrough(new CompressionStream("deflate"));
    const response = new Response(compressedStream);
    const buffer = await response.arrayBuffer();

    const bytes = new Uint8Array(buffer);
    let binary = "";
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }

    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  } catch (error) {
    console.error("Compression failed, falling back to raw base64", error);
    return "raw_" + btoa(encodeURIComponent(JSON.stringify(theme)));
  }
}

/**
 * Decompresses a compressed theme string back into a DesignTheme JSON object.
 * Supports both deflate compressed base64url and raw fallback base64.
 */
export async function decompressTheme(compressedStr: string): Promise<DesignTheme> {
  if (compressedStr.startsWith("raw_")) {
    const rawBase64 = compressedStr.slice(4);
    return JSON.parse(decodeURIComponent(atob(rawBase64))) as DesignTheme;
  }

  if (typeof window === "undefined" || !window.DecompressionStream) {
    // If we receive a compressed string but don't support DecompressionStream, we throw
    throw new Error("DecompressionStream not supported in this environment.");
  }

  // Restore standard Base64 characters and padding
  let base64 = compressedStr.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }

  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  const stream = new Blob([bytes]).stream();
  const decompressedStream = stream.pipeThrough(new DecompressionStream("deflate"));
  const response = new Response(decompressedStream);
  const jsonString = await response.text();

  return JSON.parse(jsonString) as DesignTheme;
}
