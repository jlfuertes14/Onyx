# Onyx — Advanced Features & Polish Recommendations

Based on the core mandates of the project (Anti-Slop, Polish, `emil-design-eng`, and `taste-skill`), the following features are recommended to be added to the Onyx roadmap. These features elevate the application from a generic "AI website builder" to a professional **Design System Forge**.

---

## 1. The "Kitchen Sink" / Styleguide View (Core Design System Feature)

**What**: Currently, the preview shows a full template (like a landing page). A true Design System Forge needs a raw styleguide view.
**Feature**: Add a toggle in the preview panel: `[ Template | Styleguide ]`. The Styleguide view renders the raw tokens independently of a template: 
- Typography scales (H1-H6, paragraph)
- Color swatches (Primary, Accent, Background, Surface)
- Button variants (Default, Secondary, Outline, Ghost)
- Form inputs and states
**Why**: Users need to verify the low-level primitives before looking at composed templates. This proves the system is robust, not just a one-off page.

## 2. WCAG Contrast Auto-Corrector (Anti-Slop)

**What**: Generative AI color generation often fails accessibility standards (e.g., generating light gray text on a white background because it thinks it looks "minimalist").
**Feature**: Run a post-generation mathematical check (using a library like `color2k`). If the generated `primary` vs `background` contrast ratio falls below WCAG AA (4.5:1), automatically shift the lightness/darkness to pass *before* rendering the preview.
**Why**: Guarantees that every generated design is not just aesthetically pleasing, but functionally usable and accessible out of the box.

## 3. Smart Dark Mode Generation (Dual-Theme Tokens)

**What**: `FUTURE.md` mentions "Light mode version" as a Theme Variant. Dark mode shouldn't be an afterthought variant; it should be native.
**Feature**: The AI prompt should mandate generating both `light` and `dark` color palettes simultaneously. The preview panel gets a Sun/Moon toggle to instantly flip the generated theme using `next-themes`.
**Why**: Modern design systems require dual themes by default. It's a standard expectation for any high-end UI tool.

## 4. "Token Locking" during Iterative Prompts

**What**: Iterative prompting ("Make the hero darker") is great, but generative AI is notorious for accidentally changing other things (like the font) when you only asked to change the color.
**Feature**: Add a "Lock" 🔒 icon next to tokens in the UI (e.g., in the Styleguide view or a token sidebar). When a user locks the `headingFont` and prompts "Make it blue", the system explicitly instructs the AI: `Do not modify [headingFont], it is locked.`
**Why**: Gives the user deterministic, granular control over the AI's "remixing" process, reducing frustration.

## 5. Fluid Typography & Spacing Intelligence

**What**: Currently, typography is driven by static sizes or simple scaling.
**Feature**: The AI should generate `clamp(min, preferred, max)` values for fluid, responsive typography based on the vibe. For example, "Brutalist" gets massive, aggressive clamp scaling on desktop but tight mobile sizes, while "Editorial" gets balanced, highly readable scales. It should also generate paired `letterSpacing` and `lineHeight` specific to the chosen fonts.
**Why**: Static font sizes look like "AI Slop". Fluid typography feels like a senior design engineer built it.

## 6. Shadcn CLI Integration (Export)

**What**: While single-file TSX export is useful, developers want system-level integration.
**Feature**: Generate a custom `tailwind.config.ts` and a CSS variables block that maps exactly to the Shadcn/UI token structure.
**Why**: Developers don't just want a generated page; they want to drop the generated tokens into their existing Shadcn installation and have all their local components instantly adopt the Onyx theme.

## 7. Vibe Linter / Taste Check

**What**: Mandating `taste-skill` requires a reliable way to evaluate the output.
**Feature**: A background utility function that evaluates the generated JSON before presenting it. Are there too many clashing saturated colors? Are the `motion` durations too slow? It assigns a "Vibe Score". If the score is below a threshold, it silently regenerates before showing the user.
**Why**: Acts as an automated quality gate to prevent the user from ever seeing a "bad" design, maintaining the illusion of perfect AI taste.
