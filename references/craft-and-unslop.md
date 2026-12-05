# Anti-Slop Craft & Product Direction (M3E Edition)

Material 3 Expressive gives you organic shapes, tonal containers, and spring motion — **craft** is what stops an M3E screen from looking like a generic AI template. This guide adapts the anti-slop discipline from [unslop](https://heydamir.design/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir), CC BY 4.0) to Material 3 Expressive.

---

## 1. Set the 5-Line Direction Before Coding

Write five plain lines from what the product actually does before touching CSS or components:

- **Product:** What it does and for whom, in one plain sentence.
- **Character:** 2–3 concrete words (e.g., `calm, exact, warm` or `fast, playful, campus-first`). *Banned:* `clean`, `modern`, `sleek`, `minimal`, `premium`.
- **World:** The physical material or place the product belongs to (e.g., paper & ink, night-shift instruments, sunlit campus). This sets the tint of your neutral ramp and accent.
- **Moments:** `1–2` places where rich M3E color, organic `M3eShapeMedallion`, or a primary chart lives. Everything else stays quiet.
- **Signature:** One small, consistent product detail (e.g., a live status orb, keycap shortcut, or scalloped avatar frame) — one detail, not five.

---

## 2. Tinted Neutral Ramps & Quiet Chrome

Keep backgrounds, cards, and borders inside **one low-saturation neutral ramp** tinted toward the product's World. Reserve saturated accent color (`primary` / brand hue) for the primary CTA, active selection, and your 1–2 Moments.

| Role | Graphite (Neutral) | Warm (Paper / Human) | Ink (Night / Technical) |
| :--- | :--- | :--- | :--- |
| **Darkest / Sidebar** | `#0F0F10` | `#12110F` | `#07080D` |
| **Dark Canvas** | `#141415` | `#14120C` / `#161513` | `#0B0D14` |
| **Dark Card** | `#19191B` | `#1D1A12` / `#1C1A18` | `#11141C` |
| **Dark Raised / Tile** | `#232325` | `#282317` / `#262421` | `#1A1E28` |
| **Light Canvas** | `#FAFAFA` | `#FAF8F3` / `#F7F4EE` | `#F5F7FA` |
| **Light Card** | `#FFFFFF` | `#FFFFFF` / `#FDFBF7` | `#FFFFFF` |
| **Light Raised / Tile** | `#F4F4F5` | `#F3EFE4` / `#EFE9DF` | `#ECEFF4` |

- **Three text roles:** `on-surface` (primary), `on-surface-variant` (secondary), `muted` (`>= 4.5:1` for captions/meta).
- **Hairline:** primary text color at `6–10%` opacity (avoid neon or high-contrast colored borders).
- **Dark-mode depth without glow:** use tonal surface steps + an optional subtle top-edge highlight (`inset 0 1px 0 rgba(255,255,255,0.12)`) on active tiles instead of colored drop shadows or glows.

---

## 3. Icons, Copy & Number Discipline

### Icons
- Use **one line-icon set** (e.g., `lucide-react`) at a consistent size (`16px` or `18px`, `1.5–1.75` stroke) with `currentColor` — never raw emoji (`🏠`, `🚀`, `🔥`, `✨`) as UI chrome or pill prefixes.
- Keep a fixed icon box width (`w-5` / `20px`) and consistent gap (`8–10px`) so stacked row labels align in one crisp vertical column.
- Drop decorative `Sparkles` icons and `New ✨` / `PRO` / `Beta 🚀` badge noise.

### Copy
- **No greeting headlines** (`Welcome back! 👋`). Name the page, workflow, or period (`October 2026`, `Mission Center`).
- **No `!` or `!!`**, no trailing periods on headings, labels, buttons, or short captions (only multi-sentence paragraphs keep periods).
- **No hype words:** ban `supercharge`, `seamless`, `unlock`, `magic`, `revolutionize`, `game-changing`, and `AI-powered` filler.
- **Comparisons over bare deltas:** write `+12% vs last month` or `3 fewer vs last week`, never `+12%!!`.
- **Short labels & placeholders:** `Search`, not `Search anything...`.

### Numbers, Stat Cards & Charts
- Apply `tabular-nums` everywhere digits appear and keep **one consistent format** per screen (don't mix `$48,210` with `$124,860.40`).
- **Stat cards are numbers:** label + big figure + comparison. Do not stuff sparklines, mini-bars, or decorative icons inside every stat card.
- **Vary grid rhythm:** avoid 4 equal-width cards with identical layouts; pair compact stat tiles above one wide primary chart or beside a narrower ranked list.
- **Charts:** muted grid, mono labels, `1` highlight accent on the series/period that matters, and neutral steps for everything else (no rainbow bars or glowing bars).

---

## 4. Motion Hygiene

- **Never use `transition-all`** — always name explicit properties (`transition-colors`, `transition-[transform,opacity]`).
- **Never animate layout properties** (`width`, `height`, `top`, `left`, `margin`) or large blurs; animate `transform` and `opacity` (plus bounded `border-radius` on press).
- **No gratuitous looping motion:** ban `animate-pulse` / `animate-ping` on static elements, shimmer headings, breathing glows, and parallax. Keep looping motion strictly for genuine live/loading indicators.
- **At most one calm load entrance:** short fade + `6–12px` rise (`40–60ms` stagger across at most 6 items), never cards flying in from all sides.

---

## 5. Final Template Check

Before shipping, ask:
> *"If I swapped the product name for another product's, would this screen still fit?"*

If yes, the screen still looks like a template. Push the **World** tint, the **product's own nouns**, the **1–2 Moments**, and the **Signature** detail until it unmistakably belongs to this app.

---

*Craft principles adapted from [unslop](https://heydamir.design/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*
