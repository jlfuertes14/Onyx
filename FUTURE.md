# Onyx — Future Roadmap & Feature Suggestions

> A living document for planned improvements, feature proposals, and strategic direction for the Onyx AI Design System Forge.

---

## Priority 1 — Core UX (Do These First)

### 🔁 Iterative Prompting / Design Refinement

**What**: After a design is forged, the user can keep chatting to refine it. "Make the hero darker." "Change the font to something more editorial." "Swap the CTA text to 'Get Started Free'."

**How it works**:
- Add a `conversationHistory` array to the theme store (role: user/assistant pairs)
- On each refinement prompt, send the current `DesignTheme` JSON + the user message to Gemini
- Gemini returns a **partial patch** (only changed keys), merged with the existing theme via `Object.deepMerge()`
- Preview re-renders the same template with updated tokens — no full regeneration needed

**Why**: This is the core loop of a design tool. Forge → Refine → Copy. Without it, users have to re-generate from scratch to fix one thing.

**Implementation notes**:
```ts
// store.ts — add
conversationHistory: { role: "user" | "model"; content: string }[];

// prompts.ts — add REFINE_PROMPT                                                                                                                                                                                       
export const REFINE_PROMPT = `
You are refining an existing design system. 
Current theme: {{CURRENT_THEME_JSON}}
User request: {{USER_MESSAGE}}
Return ONLY the JSON keys that need to change. Merge-safe partial object.
`
```

---

### 🖥️ Code View — Copy the Exact TSX

**What**: A tab switcher in the preview panel: **Preview | Code**. Code view shows the rendered template's TSX with the live design tokens baked in — copyable as a single file.

**Implementation options**:
1. **Static export**: Pre-write a code serializer per template that takes a `DesignTheme` and returns a string of the TSX with tokens inlined as CSS variables or Tailwind classes
2. **Dynamic**: Use `prettier` (via `@prettier/standalone`) in the browser to format the output
3. **Multi-file**: Show a tabbed view: `Component.tsx`, `globals.css`, `tailwind.config.ts`

**UI**:
```
[ Preview ] [ Code ] [ Export ]
           ↑
     Syntax highlighted, 
     copy button top-right,
     line numbers
```

**Package**: `shiki` (lightweight, tree-shakeable) for syntax highlighting in the browser.

---

### 📄 Multi-Page Preview (Render Navbar Pages Live)

**What**: The preview renders not just the homepage but all pages implied by the navbar. Each nav link becomes a clickable tab inside the preview panel.

**How**:
- AI prompt returns `pages` array: `["Home", "About", "Services", "Contact"]`
- Each page gets its own section data in the theme JSON
- A mini router inside `PreviewPanel.tsx` maps nav clicks to sub-page renders
- Each page is a sub-template component (e.g., `ContactPage`, `AboutPage`) that reads from the same theme tokens

**Store changes**:
```ts
// Add to DesignTheme
pages: {
  name: string;
  slug: string;
  sections: string[];
  content: Record<string, unknown>;
}[];
activePage: string; // "home" | "about" | "contact" etc.
```

**Notes**: Keep pages shallow for the MVP. "About" = hero + team. "Contact" = form + map. "Services" = grid. Don't over-engineer sub-page content.

---

## Priority 2 — Offline-First Persistence & URL State Sharing

### 💾 LocalStorage Design Vault

**What**: A fully client-side design library using `localStorage` to save, load, and delete the user's forged designs. This gives users immediate persistence without requiring databases or authentication.

**Features**:
- **Design History**: Automatically saves successful forge sessions to a local history array.
- **My Vault**: Let users manually click "Bookmark" or "Save to Vault" to pin their favorite designs.
- **Visual Cards**: A local gallery component showing color chips, theme name, and template type.
- **Instant Restore**: Click a card to immediately load that theme state back into the active preview and token editor.

---

### 🔗 URL-Compressed State Sharing

**What**: A way to share designs by encoding the entire `DesignTheme` state directly in the URL query string or hash (e.g., `/preview?theme=eJytV...`). The page loads entirely serverless and client-side, making sharing instant and free.

**How it works**:
1. User clicks "Share Link".
2. The application stringifies the `DesignTheme` JSON, compresses it using a lightweight utility like `lz-string` or the browser's native `CompressionStream` (GZIP/Deflate), and encodes it as safe Base64.
3. Copies the link to the user's clipboard.
4. When another user visits the URL, the client decodes and decompresses the state, restoring the exact preview instantly.

**Benefits**:
- Zero database cost, infinite scale.
- Bookmarkable URLs.
- Instant forking (users just edit the decoded theme and copy the new URL).

---

## Priority 3 — Export & Deployment

### 📦 Code Export Options

| Export Type | Format | Use Case |
|---|---|---|
| **Single file** | `.tsx` | Drop into an existing project |
| **Next.js project** | `.zip` | Full scaffold with `app/`, `layout.tsx`, `globals.css`, `package.json` |
| **HTML/CSS** | `.html` | Static hosting, no build step |
| **Figma tokens** | `.json` | Hand-off to designer |

**Single-file export flow**:
1. User clicks "Export Code"
2. Code serializer runs on the client (no API needed)
3. Inlines design tokens as CSS custom properties at `:root`
4. Template TSX is converted to vanilla React (no theme store dependency)
5. Downloads as `[theme-name]-design.tsx`

**Next.js scaffold export** (more ambitious):
- Server action generates a `.zip` using `jszip`
- Includes: `app/page.tsx`, `app/layout.tsx`, `tailwind.config.ts`, `package.json`, `globals.css`
- User gets a ready-to-deploy Next.js project

---

### 🚀 Deployment Strategy

#### Option A — Vercel (Recommended for MVP)
- **Zero config**: Push to GitHub → auto-deploy
- **Edge functions**: `generateTheme` as an Edge Function (faster cold starts than Node.js)
- **Environment variables**: `GEMINI_API_KEY` (no database or auth secrets needed!)
- **Cost at launch**: Free tier is sufficient for early users (~100k requests/month)
- **Domain**: `onyx.app` or `useonyxdesign.com`

```bash
npm i -g vercel
vercel --prod
```

**Vercel-specific optimizations for Onyx**:
- Enable Fluid Compute for the `/api/generate` route (handles long AI responses without timeout)
- Use `export const maxDuration = 30` on the server action (Gemini can be slow)
- Image optimization via `next/image` for Pexels images (free CDN from Vercel)

#### Option B — Cloudflare Pages + Workers
- Cheapest at scale
- Workers AI can replace Gemini for some use cases
- Limitation: No Node.js runtime (must use Edge-compatible code only)
- Better for: If you later add a CDN-cached public gallery

#### Option C — Self-hosted (VPS)
- DigitalOcean / Hetzner + Docker + Nginx
- More control, cheaper at high volume
- Requires `pm2` or `docker-compose` setup
- Not recommended until product-market fit is established

#### Recommended launch sequence:
1. **Today**: Deploy on Vercel (free, client-only persistence)
2. **At 10,000 users**: Evaluate Cloudflare Pages + Workers for edge hosting to minimize compute cost
3. **At 50,000 users**: Add Redis caching for common prompts (e.g., "restaurant page" always returns similar tokens) to save LLM usage cost

---

## Priority 4 — Product Growth Features

### ✨ Prompt Enhancement
Before sending the user's vibe to Gemini, enhance it automatically:
```ts
// Enrich sparse prompts
"restaurant" → "Upscale Italian restaurant in NYC, dark romantic ambiance, 
                brick walls, candlelight, pasta-forward menu with wine pairings"
```
Use a lightweight Gemini call (Flash Lite) as a pre-processor.

### 🎨 Manual Token Editor
A side panel where users can tweak individual tokens after forging:
- Color pickers for `primary`, `accent`, `background`
- Font family dropdowns (filtered to non-reflex-reject fonts)
- Radius slider (sharp → rounded → pill)
- Live preview update on each change (no AI call needed)

### 🧠 AI-Powered Design Critic & Auditor

**What**: A design review feature where the user can click "Criticize" or "Audit" to get professional design feedback.
- Gemini acts as an expert UI/UX auditor.
- Analyzes color contrast against WCAG 2.2 standards (checks text contrast dynamically).
- Provides feedback on font pairings, layout density, and brand consistency.
- Recommends quick visual fixes (e.g. "Increase contrast of secondary copy by darkening primary from #aaa to #222").

---

### ✍️ AI Copywriting Refinement Panel

**What**: Let users select or highlight text sections in the live preview and rewrite them on the fly.
- Side drawer prompts the user to select a block of text.
- Options to: "make it brutalist", "simplify", "corporate friendly", or "punchy tagline".
- Instantly replaces the text in the theme state using a quick, cheap LLM call.

---

### 🎨 Brand-Kit Presets & Palette Lock

**What**: A section where users can select curated color palette templates (e.g., Cyberpunk, Industrial Brutalist, Nordic Minimalist) to pre-seed the forge.
- **Palette Lock**: Let users lock certain colors (e.g., a specific brand green `#00ff88`) so that when they run "Iterative Prompting / Design Refinement", the AI knows it *must* keep that color constant and only change secondary aesthetics.

### 🔢 Usage Analytics
Track which templates are most forged, which prompts are most common, what refinement patterns exist. Use PostHog (free tier) for event tracking.

### 🌙 Theme Variants
After forging, auto-generate 3 variants:
- **Light mode version** of the same design
- **Warmer palette** variant
- **More minimal** variant
One Gemini call, three outputs.

---

## Technical Debt to Address

| Issue | Fix |
|---|---|
| `GenericTemplate` still exists as fallback | Review and remove or make it as polished as the named templates |
| No loading skeleton for preview | Add a skeleton that matches the expected template structure |
| AI prompt doesn't guarantee all content fields | Add a JSON validator + default fallback values for missing fields |
| Pexels API key can be missing | Gracefully fall back to GenerativePlaceholder CSS art (already implemented, confirm edge cases) |
| Font loading is not optimized | Use `next/font/google` instead of dynamic `link` injection |
| No error boundary on preview | Wrap `ThemeShowcase` in an `ErrorBoundary` to prevent full page crash on bad theme JSON |

---

## Future AI Model Upgrades

| Model | Use Case |
|---|---|
| **Gemini 2.0 Flash** (current) | Fast token generation |
| **Gemini 2.5 Pro** | Better prompt → theme accuracy for edge-case prompts |
| **Imagen 4** | Replace Pexels with AI-generated imagery matched to the exact theme mood |
| **Gemini Multimodal** | Let users upload a screenshot → Onyx reverse-engineers the design tokens |

> **Killer feature idea**: "Upload any website screenshot → Onyx extracts the design system and lets you remix it."

---

## Monetization Ideas (When Ready)

| Tier | Price | Features |
|---|---|---|
| **Free** | $0 | 5 forges/day, standard single-file code exports, 5 vault slots |
| **Pro** | $12/mo | Unlimited forges, unlimited local vault storage, Next.js boilerplate zip exports, AI Design Critic |
| **Team** | $49/mo | Multi-page preview generation, Figma tokens JSON export, custom template builder |
| **Agency** | Custom | White-label developer portals, dedicated hosting presets, API access |
