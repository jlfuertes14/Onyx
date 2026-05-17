# Project Onyx: High-End Design System Forge

## Core Mandates
- **Anti-Slop:** Never use default colors, generic spacing, or standard "AI-generated" looks.
- **Polish:** Every interaction must follow `emil-design-eng` principles (custom easing, stagger, spatial consistency).
- **Architecture:** Follow `backend-architect` and `nodejs-backend-patterns` for all server-side logic.

## Engineering Standards

### Frontend
- **Design Philosophy:** Reference `C:\Users\Lenovo\.agents\skills\emil-design-eng` for motion and polish.
- **Aesthetics:** Use `C:\Users\Lenovo\.agents\skills\taste-skill` (Minimalist, Industrial Brutalist, etc.) as the baseline for generated themes.
- **Components:** Use Shadcn/UI primitives for composability.
- **Animation:** Use Framer Motion with custom cubic-bezier curves (e.g., `cubic-bezier(0.23, 1, 0.32, 1)`).

### Backend
- **Model:** Use `gemini-1.5-flash` or `gemini-2.0-flash` (targeting the latest lite/preview models as requested).
- **API Patterns:** Follow `C:\Users\Lenovo\.gemini\antigravity\skills\api-design-principles`.
- **Structure:** Use Next.js Server Actions for theme generation logic.

## Project Structure
- `src/app`: Application routes and layout.
- `src/components/ui`: Core UI components.
- `src/components/preview`: Live design system preview area.
- `src/lib/ai`: AI-specific logic and prompt engineering.
- `src/lib/theme`: Token management and dynamic styling logic.
