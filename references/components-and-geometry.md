# Components, Sibling Choices & Exact M3E Geometry

Material 3 Expressive chooses components by **hierarchy, gesture friction, and scan speed** rather than habit. Use this guide to pick the right sibling component and look up exact geometry values without guessing.

---

## 1. Component Sibling-Choice Matrix

Pick the exact right component for each job ("use X instead of Y when..."):

| Job / UI Intent | Choose This | Instead Of | Why / When |
| :--- | :--- | :--- | :--- |
| **Main screen CTA** | `Filled Button (M 56px)` or `Extended FAB` | Generic small pill or plain outline button | Primary conversion/submit action sits prominently in thumb zone (`56px` height) with `primary` fill. |
| **Screen-level create action** | `FAB (56px)` or `Medium FAB (80px)` | Top-header text button | Floating persistent create/compose action anchored for one-handed mobile reach. |
| **Primary action + mode menu** | `Split Button` | Separate dropdown button + submit | Pairs one frequent default action with secondary alternatives; arrow morphs on open. |
| **2–4 mutually exclusive views or actions (equal weight)** | `Connected Horizontal Button Group` (`.m3e-connected-h`) | Loose separate pill buttons or Radio list | `3px` inner seam welds choices into one scannable bar; equalize heights with `grid-cols-*` + `whitespace-nowrap`. |
| **Top-level content switch** | `Primary Tabs` (`48px` text / `64px` icon+text) | Horizontal pill chips | Navigates across peer feed/section views under an app bar; pill indicator marks the active route. |
| **Nested filter inside one list/stream** | `Filter Chips` (`32–40px` visual, `48px` touch target) | `Primary Tabs` | Multi-select or scoped filtering (`Wave 1..4`) rather than top-level destination switching. |
| **Related settings, boost+verify+prompt, or stacked form fields** | `Connected Segmented Tile Stack` (`.m3e-segmented-tile`) | Multiple separate hairline-bordered cards | Eliminates boxed AI slop: `28px` outer caps + `6px` inner seams + `3px` gaps form one cohesive M3E group. |
| **Draggable multi-detent drawer** (`fit` / `half`) | `M3eBottomSheet` (`@m3e/react`) | Custom div drawer | Built-in backdrop, detents, and drag handle — remember `handle-touch [&_svg]:pointer-events-none` on header buttons! |
| **Instant full-height mobile form / comment stream** | Native `<dialog>.showModal()` (`94dvh`, `.m3e-mobile-sheet`) | Multi-detent bottom sheet starting at `half` | Eliminates extra drag-up swipe when users immediately want a keyboard/input flow. |
| **Confirmation / compact focused decision** | `Basic Dialog` (`280–560px`, `28px` radius) | Full-page redirect or inline expandable banner | Interruptive high-focus choice with 1 primary + 1 secondary action. |
| **Non-blocking feedback after action** | `Snackbar` (`inverse-surface` / `inverse-on-surface`) | Inline error/warning banner shifting layout | Avoids layout shift (`CLS`); never use `text-white` on `bg-inverse-surface` (dark mode flips it). |
| **Timed wait / streak / goal progress** | `WavyLinearProgressIndicator` (`wavy`) | Plain thin bar | Adds expressive motion energy to active goals and quests. |
| **Indeterminate loading state** | `M3eLoadingIndicator` (morphing polygon) | Generic CSS spinner | Cycles smoothly through M3E organic shapes (`sunny`, `cookie`, `pentagon`). |

---

## 2. Exact M3 Expressive Web Geometry Cheat Sheet

*(Values below separate published M3 / M3E specs from project/web ergonomics so nothing is passed off as spec.)*

### Official M3 / M3E Published Dimensions
- **Buttons (`XS`–`XL`):** `XS = 32dp`, `S = 40dp` (default), `M = 56dp`, `L = 96dp`, `XL = 136dp`.
- **FABs:** Regular `56 × 56dp` (`16dp` corner), Medium (M3E recommended) `80 × 80dp` (`20dp` corner), Large `96 × 96dp` (`28dp` corner).
- **Navigation Bar (Compact):** `64dp` minimum height (`Flexible Navigation Bar`) + OS safe-area inset (`env(safe-area-inset-bottom)`), baseline labeled height `80dp`; max **3–5 top-level destinations**.
- **Navigation Rail / Sidebar (Medium+):** Collapsed rail `80dp` wide; expanded navigation drawer `240–280dp`.
- **Tabs:** Primary `48dp` (inline text/icon) or `64dp` (icon stacked above label); active pill indicator `3dp` thick, min `24dp` wide. Secondary tabs: fixed `48dp` with `2dp` underline.
- **Cards:** Standard resting radius `12dp` (`medium`) — or `16px–24px` editorial override if explicitly chosen; **locked corners** (standard cards do not morph on hover).
- **Chips:** `32dp` visual height (`8dp` corner in baseline M3; full pill `9999px` in expressive suggestion rails).
- **Text Fields:** Single-line container height `56dp`; top corners `4dp` / full outline in baseline M3, or connected `.m3e-segmented-tile` (`28px/6px`) in expressive stacked forms.
- **Dialogs & Bottom Sheets:** Dialog `min-width: 280dp`, `max-width: 560dp`, `28dp` corner radius. Bottom sheet top corner radius `28dp`; drag handle visual size `32 × 4dp` centered inside a `48dp` hit target.
- **Badges:** Small presence dot `6 × 6dp` (`3dp` radius); Counter badge `16dp` height, `4dp` horizontal padding (`8dp` radius).

### Web Ergonomics & Project Design Decisions *(not fixed by M3 spec)*
- **Interactive Touch Target Floor:** `>= 48 × 48px` hit area on all interactive buttons, chips, and sheet close controls on coarse pointers (`@media (pointer: coarse)`), with `>= 8px` gap between independent targets.
- **Form Input Font Size:** Minimum `16px` (`text-base`) on `<input>`, `<select>`, and `<textarea>` so iOS Safari does not auto-zoom on focus.
- **Segmented Tile Seam Gap:** `3px` gap between connected `.m3e-segmented-tile` rows (`28px` outer cap, `6px` inner seam, `18px` press morph).
- **Mobile Full-Height Sheet Height:** `min(94dvh, calc(100dvh - 1.5rem))` with `overscroll-behavior: contain`.

---

## 3. Expressive Restraint Rules (Avoid Visual Noise)

1. **Abstract 35-shape polygons (`7-sided-cookie`, `4-leaf-clover`, `sunny`) belong on focal icons, avatars, badges, and empty-state anchors only** — never clip text-heavy containers or multi-line paragraphs into polygons.
2. **Use `1–2` expressive hero moments per screen** (e.g., one `M3eShapeMedallion` + one wavy progress bar or CTA), keeping surrounding surfaces quiet so users scan primary actions faster rather than fighting competing bright shapes.
3. **Never stack redundant emphasized text:** Mix baseline `Body` / `Label` (`400–500` in `on-surface-variant`) with `Title` / `Headline` (`600–700`) — if everything is bold, nothing stands out.
