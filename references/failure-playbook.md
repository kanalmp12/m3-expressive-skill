# Material 3 Expressive Failure Playbook (Production Post-Mortems)

Every entry below documents an actual visual, behavioral, or accessibility failure encountered while shipping a full multi-page Material 3 Expressive web app in Next.js + Tailwind CSS v4 + `@m3e/web` / `@m3e/react`. Read this before writing components so you do not repeat the same mistakes.

---

## 1. `<m3e-theme>` Dynamic Token Clashes in Dark Mode

- **Symptom:**
  - Icons or text inside `bg-primary-container` became unreadable (e.g., light-red heart outline or white label on bright yellow fill).
  - `text-on-primary-container` icons placed on dark cards (`surface-container-low`) turned muddy dark brown and vanished into the dark background.
  - "Confirmed / Verified" green rows (`bg-secondary-container text-on-secondary-container`) unexpectedly rendered as washed-out tan/yellow instead of semantic green.
  - Active reaction buttons styled with `bg-primary-container` turned bright solid yellow in Dark Mode, washing out yellow illustrations inside them.
- **Root Cause:** `<m3e-theme color="#FBBC04">` generates and injects runtime `--md-sys-color-*` values on `<m3e-theme>`. With bright warm/yellow seeds, generated `primary-container` remains saturated bright yellow even when `scheme="dark"`, `on-primary-container` stays dark espresso (`#2B1D00`), and `secondary-container` is derived from the warm hue rather than semantic emerald green. Meanwhile CSS dark-mode overrides targeting `.bg-[#FBBC04] *` also overwrite descendant colors.
- **Broken Pattern:**
  - Relying on `text-on-primary-container` outside an actual `bg-primary-container` box.
  - Putting `text-error` or light icons inside `bg-primary-container`.
  - Using `secondary-container` to mean "success green".
- **Proven Fix:**
  1. Pair every explicit medallion/button fill with an explicit foreground token (e.g. `containerColor="#FBBC04"` + `color="#2B1D00"`, filled dark icon on warm accent).
  2. Never place `text-on-primary-container` on neutral dark cards — use `text-on-surface` or `text-on-surface-variant`.
  3. Keep semantic status hues (success green, warning amber, error red) in dedicated CSS custom properties (`--accent-green-soft`, `--accent-green-ink`) decoupled from `<m3e-theme>` seed derivation.
  4. Use `bg-surface-container-high text-on-surface ring-2 ring-[#FBBC04]` (or tonal ring highlight) when active buttons contain colorful illustrations.

---

## 2. Hover Morph Flicker & Zero-Radius Snapping

- **Symptom:** Moving the mouse onto or off a morphing pill button caused rapid flickering, jittery re-triggering, and momentary sharp `0px` square corners during the return animation.
- **Root Cause:** Two CSS physics bugs combined:
  1. Animating `border-radius` from `9999px` (`rounded-full`) to `16px` with an overshooting spring `cubic-bezier` causes the browser to interpolate from the huge `9999` value, overshoot below `0` during bounceback, clamp negative radii to `0px` (sharp square), and snap back.
  2. Triggering a shape/geometry shrink on `:hover` moves the button edge out from under the stationary cursor, firing `mouseleave` → expanding back → firing `mouseenter` in a loop.
- **Broken Pattern:**
  - `transition: border-radius 350ms cubic-bezier(0.42, 1.67, 0.21, 0.90)` on `rounded-full` buttons on `:hover`.
- **Proven Fix:**
  1. Separate motion tracks: use a **non-overshooting decelerate curve** (`cubic-bezier(0.2, 0.9, 0.3, 1)`) for `border-radius`, and reserve the bouncy spatial spring strictly for `transform` (`scale`).
  2. Morph corners from bounded radii (e.g., `28px → 18px`), or trigger shape swaps on **`:active` (press)** / **selection state** rather than pointer `:hover` on outer containers.

---

## 3. Rectangular `box-shadow` Square Around `<m3e-shape>`

- **Symptom:** A subtle square shadow box appeared around organic scalloped/clover `M3eShapeMedallion` buttons (visible in both Light and Dark modes).
- **Root Cause:** `<m3e-shape>` clips its inner background via Shadow DOM `clip-path`, whereas CSS `box-shadow` (`shadow-md`, `shadow-[...]`) paints around the **unclipped square rectangular host box**.
- **Broken Pattern:** `<M3eShapeMedallion className="shadow-lg" shape="4-leaf-clover" ... />`.
- **Proven Fix:** Never apply `box-shadow` / Tailwind `shadow-*` classes on `<m3e-shape>` or its host wrapper. Achieve elevation through tonal contrast between foreground/surface layers, or use `filter: drop-shadow(...)` when true contour elevation is required.

---

## 4. `@m3e/web` Bottom Sheet Header `<svg>` Click Hijacking

- **Symptom:** Clicking a circular `X` close button or theme toggle in `<div slot="header">` inside `<M3eBottomSheet>` worked near the outer edge of the button, but failed silently when clicking directly on the icon in the center.
- **Root Cause:** Inside `@m3e/web/dist/bottom-sheet.js`, `_headerSwipeInputFilter` checks:
  ```js
  input.target instanceof HTMLElement && (input.target.classList.contains("handle-touch") || isFocusable(input.target))
  ```
  An `<svg>` element is an `SVGElement` (not `HTMLElement`), so clicks landing directly on the SVG get swallowed by the bottom sheet's drag-handle gesture recognizer.
- **Broken Pattern:** Placing `<button onClick={close}><X /></button>` inside `slot="header"` of `M3eBottomSheet`.
- **Proven Fix:** Add BOTH `handle-touch` and `[&_svg]:pointer-events-none` (or `pointer-events-none` on icons) to every interactive button/link inside `slot="header"` of an `M3eBottomSheet`.

---

## 5. Stacked Header Slot Margin & Clipped Outer Rings in Scrollable Sheets

- **Symptom:**
  1. Excess vertical blank gap (`~28px`) appeared directly beneath the bottom sheet title.
  2. Yellow active selection borders (`ring-2`) and focus highlights on cards inside `overflow-y-auto` scroll containers were sliced off vertically along the left and right edges.
- **Root Cause:**
  1. `@m3e/web`'s Shadow DOM sheet applies `m3e-bottom-sheet > [slot="header"] { margin-block-end: var(--m3e-bottom-sheet-padding-block); }` (`16px`), stacking onto React wrapper `pb-1` + child `mt-2`.
  2. Standard `ring-2` uses an outset `box-shadow` (`0 0 0 2px`) that extends outside the element's border box, so `overflow-y-auto` clips the left and right edges (`overflow-x` defaults to `auto`/`hidden`).
- **Broken Pattern:** Using outset `ring-2` / `focus:ring-2` on full-width children inside scroll containers, and adding extra `pb-*`/`mt-*` inside `M3eBottomSheet`.
- **Proven Fix:**
  1. Explicitly set `m3e-bottom-sheet > [slot="header"] { margin-block-end: 8px; }` (or `0px`) and remove redundant header bottom padding / first-child top margin.
  2. Always use `ring-inset ring-2` / `focus:ring-inset focus:ring-2` / `focus-within:ring-inset` on tiles and inputs inside scroll views.

---

## 6. Double Concentric Focus Rings on Inputs

- **Symptom:** Focusing a text field displayed two separate nested focus strokes (a tight rectangular blue outline AND a rounded outer yellow ring).
- **Root Cause:** A global `@layer base :focus-visible { outline: 2px solid ...; outline-offset: 3px; }` rule painted its offset outline around an `<input>` or `<textarea>` that also applied `focus:ring-2`.
- **Broken Pattern:** Mixing global `:focus-visible` outlines with un-reset custom focus rings (`focus:ring-2` without `focus:outline-none`), or leaving `outline-none` without a replacement ring.
- **Proven Fix:** Inside borderless connected M3E input tiles, give the `<input>`/`<textarea>` `focus:outline-none` and put the visible focus treatment on the parent `.m3e-segmented-tile` via `focus-within:bg-surface-container-high focus-within:ring-2 focus-within:ring-inset focus-within:ring-[brand]`. Keep `:focus-visible` active on all buttons, links, checkboxes, and standalone controls.

---

## 7. "Fake M3E Slop" vs. Authentic Material 3 Expressive Craft

- **Symptom:** A freshly redesigned form looked like generic "AI template boxes" (`"make it be m3expressive not another slop"`).
- **Root Causes & Slop Tells:**
  - Bent `border-l-[3px] border-[#FBBC04]` accent stripe warping awkwardly around `rounded-[20px]` corners.
  - Multiple disconnected flat dark rectangles (`bg-surface-container-low`) with hairline borders instead of connected tonal groups.
  - Redundant explainer sentences under self-explanatory headers and decorative `Sparkles` icons.
  - Ugly native diagonal resize handle (`///`) in the bottom-right corner of fixed-row `<textarea>` elements.
- **Proven Fix:**
  1. Replace stacked individual boxes with a **single connected `.m3e-segmented-tile` stack** (`gap-[3px]`, `28px` outer caps, `6px` inner seams).
  2. Replace bent left-border accent strips with a cohesive tile containing a purposeful `M3eShapeMedallion` (`7-sided-cookie`, `4-leaf-clover`).
  3. Group form fields into a connected 2-tile borderless M3E filled stack using `resize-none [field-sizing:content]` so textareas auto-grow cleanly without the browser resize grip.

---

## 8. Monochrome Icon Contrast & Reaction Icon Ambiguity

- **Symptom:**
  - Black brand icons (TikTok / X) became invisible dark-on-dark in Dark Mode.
  - `bg-inverse-surface text-white` badges turned white-on-cream in Dark Mode (`inverse-surface` becomes pale cream `#F5F0E5`).
  - Five reaction bees looked nearly identical at `24px–32px` because they shared one side-profile body with a tiny overlay mark.
- **Proven Fix:**
  1. Always use `fill="currentColor"` / `stroke="currentColor"` on monochrome icons — never hardcode `#0F172A` or `#FFFFFF`.
  2. Always pair `bg-inverse-surface` exclusively with `text-inverse-on-surface`, or use explicit matched surface/ink pairs for high-contrast overlays over media.
  3. For small multi-option icon sets (`28–36px`), differentiate every icon by **silhouette + dominant color + face/prop** (e.g. heart eyes + floating heart, flame crown + sunglasses, emerald headband + checkmark badge, overflowing honey pot) with white `#FFFDF7` halos where dark accents overlap, and pair each icon with a short `11px` label.

---

## 9. Horizontal Chip Rails Failing Mouse Drag on Desktop

- **Symptom:** Users on desktop browsers could not drag horizontal `overflow-x-auto` quick-note chips sideways (`"fix drag with mouse not working"`), and dragging slightly would accidentally trigger a chip click or select text.
- **Root Cause:** Browsers treat `overflow-x-auto` as touch-swipe-only; mouse clicks start native text selection or button clicks.
- **Proven Fix:** Attach `useMouseDragScroll()` (in [`examples/M3eExpressivePrimitives.tsx`](../examples/M3eExpressivePrimitives.tsx)):
  - Listen on `window` `pointermove`/`pointerup` for `pointerType === "mouse"` with a **`4px` drag threshold** so normal clicks pass straight through, drags scroll `rail.scrollLeft` smoothly, and `shouldSuppressClick()` blocks the trailing click event after a drag.
  - Add a **non-passive `wheel` listener** (`{ passive: false }`) translating vertical mouse wheel `deltaY` into `scrollLeft`.
  - Pair with `select-none cursor-grab active:cursor-grabbing` and `draggable={false}` on inner buttons plus a gentle right-edge mask gradient (`mask-image: linear-gradient(to right, black 0%, black 90%, transparent 100%)`).

---

## 10. Tailwind CSS v4 Cascade Overriding Caller Classes & Uneven Grids

- **Symptom:** A shared button component ignored `min-h-11 bg-primary-container` passed via `className`, and a 3-button action bar had mismatched button heights (`min-h-[38px]` vs `min-h-11` vs `50px` wrapped text).
- **Root Cause:** In Tailwind v4, utility specificity and source order can allow internal `bg-*` / `min-h-*` classes inside a component to beat caller `className` overrides. Additionally `flex-wrap` lets long localized labels push one button taller than its siblings.
- **Proven Fix:** Expose explicit `size` / `variant` props on shared components (or use `tailwind-merge`), enforce uniform `grid-cols-3` + fixed `min-h-11 whitespace-nowrap` across equal action bars, and shorten CTA labels cleanly so none wrap onto two lines.

---

## 11. Collapsed Full-Viewport Split Layouts Under Transition Wrappers

- **Symptom:** Full-height desktop split views (`h-dvh` cinema/feed + docked right pane) collapsed vertically or lost scroll containment.
- **Root Cause:** Intermediate layout/transition wrappers (`div`, route transition boundary) between `main` (`h-full`) and the page component omitted `h-full min-h-0 flex flex-col`. Flex children require `min-h-0` to constrain nested scroll regions.
- **Proven Fix:** Propagate `h-full min-h-0 flex-1` cleanly down every structural wrapper from viewport container to scrollable pane, and ensure desktop `min-h-dvh` layouts only lock `overflow-hidden` inside dedicated full-screen app views.

---

## 12. Share Graphics & Modals Drifting from Page M3E Aesthetics

- **Symptom:** An app modal used M3E tokens, while the generated IG Story / share PNG image still looked like a plain SaaS gradient poster.
- **Proven Fix:** Keep exported image renderers (Canvas 2D / Satori / OG endpoints) in visual parity with the live UI: draw the same organic scalloped frame (`drawScallopedCookiePath`), `28px` rounded tonal cards, brand-tinted dark/warm neutrals, tabular metrics, and crisp vector/PNG brand lockups instead of falling back to generic dark-blue gradients.
