---
name: m3-expressive
description: >-
  Production-tested Material 3 Expressive (M3E) design and engineering skill for
  web apps and mobile-first React / Next.js / Tailwind CSS / @m3e/web projects.
  Use when designing, building, auditing, or unslopping interfaces with Material
  3 Expressive — including connected segmented tile stacks, organic shape
  medallions, expressive spring motion, light/dark dynamic theming, bottom
  sheets, forms, icons, and share graphics. Captures real production failure
  post-mortems so agents ship authentic M3E craft instead of generic AI slop.
---

# Material 3 Expressive (M3E) — Production Web & App Skill

Build authentic **Material 3 Expressive** interfaces (inspired by Android 16 / Google M3E) that look crafted, feel tactile, pass WCAG AA contrast in both Light and Dark themes, and avoid every common Shadow DOM, CSS cascade, and "AI slop" trap.

## Core Design Direction

M3 Expressive is an **evolution of Material 3** (not "M4"), backed by 46 research studies showing up to `4×` faster visual scanning when key controls break surrounding shape and contrast. Every expressive flourish must direct attention to what matters on screen — if it does not, strip it out.

Material 3 Expressive is **not** "rounded cards with a bright gradient." Real M3E is built from five structural pillars:

1. **Connected Tonal Architecture:** Group related rows, settings, or form inputs into **connected segmented tile stacks** (`28px` outer corners, `6px` inner corners, `3px` seam gaps) and **connected horizontal button groups** (`9999px` outer caps, `6px` inner seams) instead of scattering floating hairline-bordered boxes.
2. **Intentional Organic Shapes:** Use M3E's 35-shape system (`7-sided-cookie`, `4-leaf-clover`, `sunny`, `soft-burst`, `very-sunny`, `8-leaf-clover`, `pill`) as purposeful focal medallions (`M3eShapeMedallion`) — never decorative clutter or polygons around text-heavy paragraphs.
3. **Quiet Chrome, One Bright Moment:** Keep surfaces neutral/warm tonal steps (`surface`, `surface-container-low`, `surface-container`, `surface-container-high`, `surface-container-highest`) and reserve saturated brand color for the primary CTA, active selection, or 1–2 hero moments per screen.
4. **Separated Motion Physics:** Use **Spatial** springs (gentle bounce) strictly for `transform` (`scale` / `translate`), **no-overshoot curves** for `border-radius` morphs, and **Effects** springs (no bounce) for color and opacity. Always honor `prefers-reduced-motion`.
5. **Dual-Theme Contrast Discipline:** Verify every surface, icon, badge, and focus ring in **both Light and Dark modes** at Desktop and Mobile (`390×844`) viewports before declaring work done.

### Spec vs. Design Decision Contract

Do not invent plausible-sounding Material dimensions or timings and pass them off as official spec. Look up component choice, container heights, corners, typography, and springs in `./references/*`. When specifying something M3 does not fix (for example, an internal grid gap or stagger delay), explicitly distinguish **From M3** vs. **Project design decision**.

---

## Non-Negotiable Rules (Learned from Production Failures)

Read [references/failure-playbook.md](./references/failure-playbook.md) before writing complex M3E components. The top rules that prevent 90% of regressions:

1. **Never trust `<m3e-theme>` dynamic `primary-container` / `secondary-container` blindly in Dark Mode:**
   - `<m3e-theme color="#...">` overrides `--md-sys-color-*` at runtime. With yellow/warm seeds, `primary-container` can remain bright yellow and `on-primary-container` dark espresso even in Dark Mode, while `secondary-container` shifts to muddy olive-tan instead of semantic green.
   - **Rule:** Never place `text-on-primary-container` on a neutral surface (`surface-container-*`). Never put an arbitrary colored icon (like `text-error`) inside `bg-primary-container`. For brand medallions, pass explicit paired `containerColor` + `color` (e.g., `#FBBC04` + `#2B1D00`). Keep semantic status hues (`success`, `warning`, `error`) in independent CSS tokens.
2. **Never put `box-shadow` on `<m3e-shape>` / `M3eShapeMedallion`:**
   - `<m3e-shape>` clips via Shadow DOM `clip-path`, while host `box-shadow` renders as an ugly rectangular square around the organic shape. Use tonal contrast or `filter: drop-shadow(...)`.
3. **Never morph `border-radius` from `9999px` on `:hover` with a bouncing spring:**
   - Overshooting `9999px → 16px` snaps past `0px` into sharp squares, and shrinking hit-boxes on `:hover` causes infinite flicker loops. Morph bounded radii (`28px → 18px`) on **`:active` (press)** or **selected state** using a non-overshooting curve (`cubic-bezier(0.2, 0.9, 0.3, 1)`).
4. **Always use `ring-inset` inside scrollable containers & eliminate double focus rings:**
   - Outer `ring-2` gets clipped by `overflow-y-auto`. Always use `ring-inset ring-2` on full-width tiles/inputs, and pair with `focus:outline-none` on inner inputs when replacing a global `:focus-visible` outline so two concentric strokes never collide.
5. **Fix `@m3e/web` Bottom Sheet header `<svg>` click-hijacking and slot margin:**
   - `@m3e/web/bottom-sheet` ignores clicks on `SVGElement` targets inside `slot="header"`. Always add `handle-touch` and `[&_svg]:pointer-events-none` on header buttons, and override `m3e-bottom-sheet > [slot="header"] { margin-block-end: 8px; }`.
6. **Make horizontal chip rails mouse-draggable on desktop:**
   - Plain `overflow-x-auto` cannot be dragged with a mouse. Always attach pointer drag-to-scroll (4px drag threshold + click suppression on release + `cursor-grab`) and non-passive vertical-to-horizontal `wheel` scrolling. See [examples/M3eExpressivePrimitives.tsx](./examples/M3eExpressivePrimitives.tsx).
7. **Zero AI-Slop Tells:**
   - Ban bent `border-l-[3px]` stripes on rounded cards, decorative `Sparkles` icons, emoji-as-UI-icons, greeting headlines/`!`, `transition-all`, gratuitous `animate-pulse`, mixed number formats, hardcoded `#0F172A` monochrome SVG fills (use `currentColor`), browser diagonal textarea resize hatches (`resize-none [field-sizing:content]`), and unverified `inverse-surface` + `text-white` pairs.
8. **Use Real `@m3e/react` / `@m3e/web` Components — Never Fake Them:**
   - Do **not** try to pass off hand-rolled `<div>` / CSS lookalikes (`<div role="dialog">`, `<button role="checkbox">`, hand-drawn SVG polygon mimics, fake CSS spinners, or custom `<div>` progress bars/tabs) as Material 3 Expressive components.
   - Hand-rolled clones only mimic static paint — they miss real M3E spring physics, wavy/morphing indicators, state-layer ripples, keyboard/ARIA contracts, and detent/gesture behavior, creating brittle slop that forces the user to catch and debug regressions.
   - Always check `@m3e/react` exports first (`button`, `button-group`, `split-button`, `segmented-button`, `fab`, `fab-menu`, `bottom-sheet`, `dialog`, `tabs`, `chips`, `checkbox`, `switch`, `progress-indicator`, `loading-indicator`, `shape`, `snackbar`, `theme`, etc.) and import the real component. Only use a native/custom control (e.g., native `<dialog>` for an instant non-detent `94dvh` mobile sheet, or native `<input type="checkbox">` inside a connected segmented toggle row) when `@m3e/react` cannot express that exact interaction — and **explicitly tell the user** why instead of silently faking an M3E component.

---

## Step-by-Step Workflow

When asked to design, build, or redesign a screen/component in Material 3 Expressive:

1. **Set the 5-Line Product Direction:** Before styling, write 1 line each for **Product**, **Character** (concrete words, never "clean/sleek/modern"), **World** (sets the neutral ramp tint), **Moments** (`1–2` focal M3E highlights), and **Signature** (one consistent product detail). See [references/craft-and-unslop.md](./references/craft-and-unslop.md).
2. **First-Time Project Bootstrap (Automatic):**
   On first use in a target workspace, inspect the project (`package.json`, global CSS, and shared components directory) before writing UI code:
   - **Packages (React / Next.js apps):** If `@m3e/react` or `@m3e/web` is missing from `package.json` and the app uses React/Next.js components (`M3eShapeMedallion`, `<M3eTheme>`, `<M3eBottomSheet>`), install `@m3e/react` and `@m3e/web` automatically using the repo's package manager (`npm`, `pnpm`, `yarn`, or `bun` — skip if building a pure CSS/HTML site or if the user prefers zero dependencies).
   - **CSS Utilities:** Check if `.m3e-segmented-tile` and `--m3e-spring-spatial-fast` already exist in the project's global stylesheet (e.g. `src/app/globals.css`, `app/globals.css`, or `src/index.css`). If missing, automatically import or merge [examples/m3e-expressive.css](./examples/m3e-expressive.css).
   - **React Primitives:** If `M3eSegmentedSection` / `M3eShapeMedallion` / `useMouseDragScroll` do not exist in the project yet, scaffold [examples/M3eExpressivePrimitives.tsx](./examples/M3eExpressivePrimitives.tsx) into the project's shared components directory matching its existing conventions and path aliases.
3. **Load only the relevant reference file(s):**
   - Product direction, neutral ramps, copy/icon/chart craft & anti-slop rules → [references/craft-and-unslop.md](./references/craft-and-unslop.md)
   - Choosing between sibling components & looking up exact M3E geometry (`dp`/`px`) → [references/components-and-geometry.md](./references/components-and-geometry.md)
   - Fast scan of what to do and avoid → [references/dos-and-donts.md](./references/dos-and-donts.md)
   - Capturing new failures and updating this skill → [references/self-learning.md](./references/self-learning.md)
   - Spacing scale, component corner shapes, contrast and readability checks → [references/spacing-shape-and-readability.md](./references/spacing-shape-and-readability.md)
   - Delegating parallel UI builds and browser verification to subagents → [references/subagent-orchestration.md](./references/subagent-orchestration.md)
   - Test matrix, grep audits, interaction checks, Playwright hooks → [references/testing-and-verification.md](./references/testing-and-verification.md)
   - Auditing or debugging M3E bugs / dark-mode contrast / Shadow DOM issues → [references/failure-playbook.md](./references/failure-playbook.md)
   - Setting up color ramps, dark mode, or `<m3e-theme>` → [references/color-and-dark-mode.md](./references/color-and-dark-mode.md)
   - Building segmented stacks, shape medallions, motion, or responsive layouts → [references/shapes-motion-and-layout.md](./references/shapes-motion-and-layout.md)
   - Building bottom sheets, native `<dialog>` sheets, forms, toggles, or draggable chip rails → [references/web-components-and-forms.md](./references/web-components-and-forms.md)
   - Configuring typography, emphasized roles, or tall scripts (Thai / SEA / CJK) → [references/typography-and-scripts.md](./references/typography-and-scripts.md)
4. **Apply the Anti-Slop Redline & Template Check:**
   - Remove unnecessary wrapper borders, nested boxes inside boxes, `transition-all`, gratuitous `animate-pulse`, emoji chrome, exclamation marks, and redundant helper text.
   - Verify `48×48px` minimum touch targets, `16px` (`text-base`) minimum font size on form inputs (prevents iOS zoom), `tabular-nums` with one number format, and `currentColor` on monochrome brand SVGs.
   - Run the **Template Check**: if swapping the product name still fits, push the product's own nouns, World ramp, and Signature detail harder.
5. **Verify in a real browser across 4 matrices** (full checklist in [references/testing-and-verification.md](./references/testing-and-verification.md); if delegating build/verification to subagents, follow [references/subagent-orchestration.md](./references/subagent-orchestration.md)):
   - Desktop (`1280×800` or `1440×900`) — Light & Dark modes.
   - Mobile (`390×844`) — Light & Dark modes.
   - Test actual interactions: active press/toggle states, sheet header close buttons (clicking directly on the SVG icon), keyboard focus rings, horizontal rail mouse drag + chip click, and zero console/page errors.
6. **Learn & Update This Skill (When New Traps Surface):**
   - Whenever you hit and verify a new M3E / `@m3e/web` / dark-mode failure or receive a user UI correction not yet covered here, follow [references/self-learning.md](./references/self-learning.md) to route the verified fix into the matching reference file (and ask before writing to a global skill folder or pushing upstream).
