# Shapes, Motion Physics & Expressive Layout

Material 3 Expressive uses **shape variation**, **connected grouping**, and **calibrated spring motion** to make controls scannable and tactile without visual noise.

---

## 1. Corner Radius Scale & Concentric Geometry

| Token | Radius | Typical Usage |
| :--- | :--- | :--- |
| `none` | `0px` | Full-bleed bars, edge-to-edge dividers |
| `extra-small` | `4px` | Inner micro tags |
| `small` | `8px` | Inner tiles / compact inline elements |
| `medium` | `12px` | Standard M3 cards, small medallions |
| `large` | `16px` | Medium containers, standalone inputs |
| `large-increased` *(M3E)* | `20px` | Prominent action banners, compact cards |
| `extra-large` | `28px` | Outer caps of `.m3e-segmented-tile` stacks, dialogs, bottom sheets |
| `extra-large-increased` *(M3E)* | `32px` | Expressive hero containers |
| `full` | `9999px` | Primary CTA pills, quick-note chips, circular icon buttons, horizontal `.m3e-connected-h` end caps |

### Concentricity Rule
Never give an inner box the same corner radius as its padded parent:
$$\text{Inner radius} = \max(4\text{px},\ \text{Outer radius} - \text{Padding})$$
*(Example: `28px` sheet container with `16px` padding → `12px–16px` inner controls, or `28px` tile cap).*

---

## 2. Connected Segmented Architecture (`.m3e-segmented-tile` & `.m3e-connected-h`)

Instead of scattering 4 separate rounded boxes with hairlines, weld related items into a **connected stack**:

- **Vertical stack (settings rows, action + confirm toggle + prompt, form input + textarea):**
  - Container: `flex flex-col gap-[3px]`
  - Position via `getSegPos(index, length)`:
    - `"single"`: `border-radius: 28px`
    - `"first"`: `border-radius: 28px 28px 6px 6px`
    - `"middle"`: `border-radius: 6px`
    - `"last"`: `border-radius: 6px 6px 28px 28px`
  - Interactive press morph (`data-seg-interactive="true"`): `:active` morphs gently to `18px`.
- **Horizontal connected button group (action bars, segmented switches, mode pickers):**
  - Container: `inline-flex items-center gap-[3px]` (`.m3e-connected-h`)
  - Outer end caps: `9999px`; interior adjacent edges: `6px`.
  - Equal-weight action bars: use `grid grid-cols-3` + `min-h-11 whitespace-nowrap` so localized labels never warp button heights asymmetrically.

---

## 3. `@m3e/react/shape` Organic Medallions (`M3eShapeMedallion`)

Use `@m3e/react/shape`'s 35-shape vocabulary intentionally for primary focal points, status orbs, empty-state anchors, or share cards:
- **Valid `ShapeName` identifiers** include: `"circle"`, `"square"`, `"pill"`, `"arch"`, `"gem"`, `"oval"`, `"triangle"`, `"diamond"`, `"pentagon"`, `"4-leaf-clover"`, `"8-leaf-clover"`, `"7-sided-cookie"`, `"9-sided-cookie"`, `"12-sided-cookie"`, `"sunny"`, `"very-sunny"`, `"soft-burst"`, `"burst"`, `"puffy"`. *(Note: `"cookie-7"` is INVALID in `@m3e/web` — always use `"7-sided-cookie"`!)*
- **Always pair explicit contrast:** Pass `containerColor` + `color` explicitly (`#FBBC04` + `#2B1D00`, or `var(--md-sys-color-surface-container-highest)` + `var(--md-sys-color-on-surface)`).
- **Never apply CSS `box-shadow` to `<m3e-shape>`:** `<m3e-shape>` masks via internal `clip-path`, leaving host `box-shadow` as a visible square around the organic shape.

---

## 4. Motion Physics: Spatial vs. Effects (Zero-Flicker Rules)

| Spring Token | Use Case | CSS Curve | Duration |
| :--- | :--- | :--- | :--- |
| `--m3e-spring-spatial-fast` | Tactile scale on press, small badge pops | `cubic-bezier(0.42, 1.67, 0.21, 0.90)` | `350–380ms` |
| `--m3e-spring-spatial-default` | Sheets, pane reveals, card entrances | `cubic-bezier(0.38, 1.21, 0.22, 1.00)` | `500ms` |
| `--m3e-spring-spatial-slow` | Full hero morphs, route transitions | `cubic-bezier(0.39, 1.29, 0.35, 0.98)` | `650ms` |
| `--m3e-spring-effects-fast` | Hover background, text color, opacity | `cubic-bezier(0.31, 0.94, 0.34, 1.00)` | `150–160ms` |
| `--m3e-spring-effects-default` | Unlock state fade, surface elevation shifts | `cubic-bezier(0.34, 0.80, 0.34, 1.00)` | `200ms` |

### Critical Anti-Flicker Laws
1. **NEVER use an overshooting spatial spring on `border-radius`!** Use a crisp non-overshooting decelerate curve `cubic-bezier(0.2, 0.9, 0.3, 1)` so corners never snap to `0px`.
2. **NEVER morph `9999px` (`rounded-full`) directly on hover:** Morph bounded values (`28px → 18px`) on **`:active`** press or selection, keeping pointer hover geometry completely stable.
3. **Accessibility (`prefers-reduced-motion`):** Strip transitions/animations inside `@media (prefers-reduced-motion: reduce)`.

---

## 5. Touch Targets, Breakpoints & Share Visual Parity

- **Window Size Classes:** Compact (`< 600px`, single column, bottom bar + sheets), Medium (`600–839px`), Expanded (`840–1199px`, side rail / split pane), Large (`1200px+`).
- **Touch targets:** Enforce `>= 48×48px` (`min-h-12 min-w-12`) on all mobile controls (`@media (pointer: coarse)` guard in CSS), with `>= 8px` gap (`gap-2`) between independent buttons.
- **Mobile Top-Bar Hygiene:** On compact phones (`< 768px`), avoid stacking redundant top bars above bottom navigation; put overflow items cleanly in a bottom sheet.
- **Exported Canvas / Share Graphics Parity:** When users share cards to Instagram Stories or social feeds, mirror the live M3E design in Canvas 2D / Satori too (scalloped `drawScallopedCookiePath` avatar frames, `28px` tonal blocks, brand accent banner, and dark/light horizontal logo lockups).
