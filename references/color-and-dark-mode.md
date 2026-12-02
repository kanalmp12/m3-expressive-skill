# Color System, Dynamic Theming & Dark Mode

Material 3 Expressive uses **semantic tonal roles** and **stepped container elevation** instead of arbitrary hex swatches or heavy shadows. This guide pairs official M3 color architecture with dark-mode safety guards learned in production.

---

## 1. Surface Container Hierarchy (Depth Without Heavy Shadows)

Replace flat white + thick borders with tonal surface steps from `surface-container-lowest` to `surface-container-highest`:

| Token (`--md-sys-color-*`) | Light Role | Dark Role | Primary Use Case |
| :--- | :--- | :--- | :--- |
| `surface` | Neutral/tinted canvas | Deep dark canvas | Page backdrop |
| `surface-container-lowest` | Purest bright step | Darkest card step | Primary cards, docked side panes, bottom sheet shells |
| `surface-container-low` | Subtle recessed step | Subtle raised step | Secondary sections, subtle list backgrounds |
| `surface-container` | Default container step | Default raised tile step | **Connected `.m3e-segmented-tile` rows**, filled inputs, nav bars |
| `surface-container-high` | Emphasized step | Higher contrast step | Active/hover tiles, secondary circular buttons (`X`, `Back`), filter pills |
| `surface-container-highest` | Highest neutral step | Brightest neutral step | Pill action chips on cards, switches off-track, filled badges |
| `outline` | Strong border | Strong border | Unchecked checkbox strokes, high-emphasis outlined fields |
| `outline-variant` | Subtle hairline | Subtle hairline | Rarely needed; avoid stacking around tonal tiles |

**Rule of Thumb:** If a tile sits on `surface-container-lowest` (white card / dark sheet `#1D1A12`), make the connected tiles **`bg-surface-container`** and their inner action pills **`bg-surface-container-highest`** so each layer steps clearly without borders.

---

## 2. Accent Roles & `<m3e-theme>` Gotchas

Official Material 3 pairs every container role strictly with its matching `on-*` role:
- `primary` / `on-primary`
- `primary-container` / `on-primary-container`
- `secondary` / `on-secondary` / `secondary-container` / `on-secondary-container`
- `tertiary` / `on-tertiary` / `tertiary-container` / `on-tertiary-container`
- `error` / `on-error` / `error-container` / `on-error-container`

### Critical `<m3e-theme>` Runtime Trap
When mounting `@m3e/react`'s `<M3eTheme color="#..." scheme={resolvedTheme} motion="expressive">`:
1. **`<m3e-theme>` recalculates `--md-sys-color-*` in JS** based on your seed `color`.
2. With **yellow / gold / warm orange seeds** (such as `#FBBC04`), the generated palette can produce:
   - `primary-container`: bright yellow `#FBBC04` even in Dark Mode
   - `on-primary-container`: dark brown `#2B1D00` even in Dark Mode
   - `secondary-container`: warm olive-tan instead of green
3. **Consequences to prevent:**
   - **NEVER** use `text-on-primary-container` on dark neutral surfaces (`surface-container-*`) — it renders dark brown on dark charcoal (`< 1.5:1` contrast). Use `text-on-surface` or `text-on-surface-variant`.
   - **NEVER** put `text-error` or light/pastel icons inside `bg-primary-container` — pair bright yellow containers with dark ink `#2B1D00` (e.g. `containerColor="#FBBC04" color="#2B1D00"`).
   - **NEVER** use `bg-secondary-container` for "Success / Verified Green" if `<m3e-theme>` is seeded with a non-green brand hue. Define explicit semantic tokens that never get overwritten by `<m3e-theme>`:
     ```css
     :root {
       --accent-green-soft: #e6f4ea;
       --accent-green-ink: #137333;
     }
     :root[data-theme="dark"] {
       --accent-green-soft: rgba(52, 168, 83, 0.18);
       --accent-green-ink: #86efac;
     }
     ```
   - **NEVER** paint `bg-[#FBBC04]` behind colorful/yellow illustrations or active emoji tiles — use `bg-surface-container-high text-on-surface ring-2 ring-inset ring-[#FBBC04]`.

---

## 3. State Layers & Accessibility Thresholds

- **State layer opacities:** Hover `8%`, Focus `10%`, Pressed `10%`, Dragged `16%` using the element's `on-*` ink color.
- **WCAG AA minimums:**
  - Body / small text (`< 18pt` regular or `< 14pt` bold): **`>= 4.5:1`**
  - Large text (`>= 18pt` regular / `>= 14pt` bold), active icons, focus rings, checkboxes: **`>= 3.0:1`**
- **Bright Yellow / Gold CTA Contrast Rule:** Never place `#FFFFFF` white text on bright yellow/amber fills (`#FBBC04` fails `4.5:1`). Always pair `#FBBC04` with deep dark ink (`#2B1D00` or `#451A03`, which gives `~11.8:1`).
- **Never rely on color alone:** Pair active/selected/error states with shape changes, checkmarks, icons, bold labels, or `aria-pressed` / `aria-invalid`.

---

## 4. Inverse Surface & Dark Media Rules

- `bg-inverse-surface` MUST always be paired with `text-inverse-on-surface` (never `text-white`!). In Dark Mode, `inverse-surface` becomes light off-white (`#F5F0E5`) so `text-white` turns invisible.
- On dark video/media stages (reels feeds, photo viewers, cinema overlays), use dark translucent ink (`bg-black/45 text-white` / `bg-surface-container-highest`) rather than theme-adaptive `bg-surface`, or light mode will paint a white card behind translucent overlays.
- Monochrome icons (`lucide`, TikTok, X, social logos) MUST use `fill="currentColor"` / `stroke="currentColor"`, never hardcoded `#0F172A` or `#1F2937`.
