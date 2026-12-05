# Spacing, Component Shape & Readability

Concrete numbers and checks for the three things that most often make an M3E screen look wrong. Separate lines marked **M3** are published Material values; lines marked **Project** are web ergonomics or house decisions, not Material spec.

---

## 1. Spacing

### Scale
Use a 4px grid. Allowed steps: `4, 8, 12, 16, 20, 24, 32, 40, 48`. A 2px nudge is acceptable inside small controls. Replace one-off values (`mt-[13px]`, `py-[11px]`) with a step.

### Rules
1. **Proximity:** space inside a group is smaller than space between groups. Label-to-field gap (`4-6px`) < field-to-field gap (`12-16px`) < section gap (`24-32px`).
2. **Same thing, same size:** every row in a list shares one height and gap; every card in a row shares one padding.
3. **Seams vs gaps:** `3px` only between tiles of one connected group (**Project**, matches Android 16 style). Between independent targets use `>= 8px` (**M3**).
4. **Touch targets:** `>= 48x48px` hit area even when the visual is smaller (**M3**). Expand with padding or an invisible hit area, never shrink the control.
5. **Safe areas:** pad bottom docks with `max(12px, env(safe-area-inset-bottom))` and top bars with `env(safe-area-inset-top)`.
6. **No stacked margins:** component slots may already add margin (for example `m3e-bottom-sheet > [slot="header"]` adds 16px). Check computed style before adding `pb-*` or `mt-*`.

### Recommended Padding by Container (Project)

| Container | Padding | Gap to next sibling |
| :--- | :--- | :--- |
| Compact panel, sheet body | `16px` | `12px` |
| Segmented tile | `px 16px, py 12-16px` | `3px` (inside group) |
| Card | `20-24px` | `16px` |
| Page edge, compact window | `16px` | n/a |
| Page edge, expanded window | `24-32px` | n/a |
| Primary footer dock | `px 16px, pt 8-10px, pb safe-area + 12px` | n/a |
| Icon + label inside a control | `8-12px` | n/a |
| Chip rail | `gap 8px` | `8px` below label |

### Spacing Smells
- Large empty band under a header: stacked slot margin + utility padding.
- Controls touching edges: padding forgotten after removing a border.
- Two rows with different heights in one list.
- A `gap-[3px]` stack whose children also have their own margins.

---

## 2. Component Shape

### Corner Scale
**M3:** `0 / 4 / 8 / 12 / 16 / 20 / 28 / 32 / 48 / full`. Pick the step by component role, not by taste.

| Component | Shape | Notes |
| :--- | :--- | :--- |
| Primary button, chip rail chip, circular icon button | `full` (`9999px`) | Morph on press only |
| Text field (standalone) | `16px` (**Project**), top `4px` for baseline filled (**M3**) | Keep `56px` or `48px` min height |
| Card (info dense) | `12-16px` (**M3** `12`), `20-24px` editorial (**Project**) | Large corners clip content |
| Segmented tile, outer caps | `28px` | Inner seams `6px`, press morph `18px` |
| Bottom sheet top, dialog | `28px` | Drag handle visual `32x4px` inside `48px` hit area |
| FAB | Regular `16px`, Medium `20px`, Large `28px` | Medium is the Expressive default for compact windows |
| Badge counter | `8px` radius | `16px` height |
| Avatar frame / hero medallion | Organic shape (`7-sided-cookie`, `4-leaf-clover`, `sunny`) | Decorative and focal only |

### Concentricity
`inner = max(4px, outer - padding)`. A `28px` tile with `16px` padding holds `12px` children. Never reuse the parent radius.

### Shape Behavior
- Cards keep locked corners; they do not morph on hover.
- Buttons and toggles may morph on press or selection (`full` to `18px`/`12px`), never on hover.
- Use one shape change to draw attention (a square action among round ones), not several.
- Never put organic polygons around paragraphs or dense lists.

### Shape Smells
- Same radius on parent and child.
- `full` radius on a tall multi-line card.
- Corner morph that overshoots (square flash).
- Seam radii that do not match across a group (`6px` mixed with `8px`).

---

## 3. Readability Check

Run on every themed screen, in Light and Dark, Desktop and Mobile.

### 3.1 Contrast (measurable)
| Element | Minimum |
| :--- | :--- |
| Body and small text (under 18pt, or under 14pt bold) | `4.5:1` |
| Large text, icons, focus rings, checkbox and switch states | `3:1` |
| Disabled controls | Exempt, but still legible as a label |
| Placeholder text | Aim `4.5:1`; never below `3:1` |

Check the pair actually rendered, not the token you intended. In a browser console:

```js
// Compute rendered contrast for an element
function contrast(el) {
  const cs = getComputedStyle(el);
  const lum = (c) => {
    const [r, g, b] = c.match(/\d+(\.\d+)?/g).map(Number).slice(0, 3)
      .map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  let bgEl = el, bg;
  while (bgEl) {
    bg = getComputedStyle(bgEl).backgroundColor;
    if (bg && !bg.endsWith(', 0)') && bg !== 'transparent') break;
    bgEl = bgEl.parentElement;
  }
  const L1 = lum(cs.color), L2 = lum(bg || 'rgb(255,255,255)');
  return ((Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05)).toFixed(2);
}
contrast(document.querySelector('YOUR_SELECTOR'));
```

Note: semi-transparent backgrounds (`rgba(..., 0.18)`) need blending with the surface beneath; verify those by eye on the real surface or with a screenshot sample.

### 3.2 Type Size and Rhythm
- Body copy `14-16px`; form inputs `>= 16px`; helper text `>= 12px`; nothing below `11px` and only for labels and badges.
- Line length `45-75` characters for paragraphs; wrap or constrain wider text.
- Line height `1.4+` Latin, `1.5-1.6` Thai and tall scripts.
- Use at most 2 weights per component (regular body, medium/semibold emphasis).
- `tabular-nums` on any number that updates.

### 3.3 Glanceability
1. Squint test: blur the screen. The primary action and the one bright moment must still be identifiable.
2. 3-second test: can a new viewer name the screen's main action?
3. Distinct states: selected, hover, focus, disabled and error must differ by more than color (shape, icon, weight or ring).
4. Distinct siblings: icons in one set (for example reactions) differ by silhouette and prop, not just hue, at their real size (`24-36px`).

### 3.4 Dark Mode Pitfalls
- Dark text on dark surface from token leakage (`on-primary-container` on neutral).
- Light ink on a bright yellow fill (needs `#2B1D00`-style dark ink).
- Hardcoded dark icon fills.
- Inverse surfaces with fixed white text.

### 3.5 Language and Script
- Render the longest real strings (Thai, long English) in the narrowest viewport.
- Confirm tone marks and stacked vowels are not clipped by `overflow-hidden` or tight `line-height`.
- Confirm buttons do not wrap to two lines unless designed to.

### 3.6 Readability Report Template
```
Screen: <route>   Viewports: <list>   Themes: <list>
Lowest contrast found: <pair> = <ratio>
Smallest text: <size>   Smallest touch target: <size>
Issues fixed: <list>   Issues left: <list>
```

---

## 4. Alignment & Optical Centering

### 4.1 Icons Inside Buttons & Pills
- **Centering:** Always wrap icon + text in `inline-flex items-center justify-center gap-2` with `shrink-0` on the icon so long labels never squash it.
- **No baseline drift:** Remove `inline` SVG baseline gaps by letting flex `items-center` align the icon box directly (`svg { display: block }` or flex child), and avoid stray `mt-0.5` / `translate-y-*` nudges on single-line buttons.
- **Thai + Latin vertical balance:** Thai tall ascenders/descenders (`thai-safe`) sit in a taller line box than Latin caps. Test buttons with both Thai and English labels — `items-center` with `leading-snug` keeps the icon centered on the visible text line.
- **Optical vs. geometric center:** Symmetric icons (`X`, `Plus`, `Check`, `Heart`, `Send`) must sit at exact geometric center (`0px` offset). Only directionally weighted shapes like a right-pointing `Play` triangle may take a subtle `+1px` optical nudge (`translate-x-[1px]`).

### 4.2 Icon-Only Buttons & Organic Medallions
- Give circular icon buttons (`X`, `Back`, `Theme`) equal width & height (`h-10 w-10` / `h-12 w-12`), `p-0`, and `inline-flex items-center justify-center` — never uneven horizontal padding.
- Inside `M3eShapeMedallion`, center the glyph with `absolute inset-0 flex items-center justify-center` so organic lobes never shift the icon off-center.

### 4.3 Row & List Alignment
- **Single-line row** (icon + label + trailing chevron): `items-center`.
- **Multi-line block** (icon beside 2+ lines of text): `items-start` with top offset aligned to the first line's cap-center — never `items-center` floating beside a tall paragraph.
- **One vertical text column:** Give every leading icon box in a list or segmented stack the exact same width (`w-5` or fixed medallion size) so text starts on one straight vertical line.

### 4.4 Browser Center-Alignment Check
Run in DevTools to verify icon centering inside any icon-only button, medallion, or button (`|dy| <= 1.5px` for buttons, `|dx| <= 1.5px` & `|dy| <= 1.5px` for icon-only buttons):

```js
function checkIconCenter(el) {
  const svg = el.querySelector('svg');
  if (!svg) return null;
  const b = el.getBoundingClientRect();
  const i = svg.getBoundingClientRect();
  return {
    dx: +((i.left + i.width / 2) - (b.left + b.width / 2)).toFixed(1),
    dy: +((i.top + i.height / 2) - (b.top + b.height / 2)).toFixed(1),
  };
}
[...document.querySelectorAll('button, a')].slice(0, 10).map((b) => [b.innerText.trim() || b.getAttribute('aria-label'), checkIconCenter(b)]);
```

### 4.5 Alignment Smells
- Icon visibly higher or lower than Thai/English button text.
- Icon squashed narrower than `16px` next to a wrapping label (missing `shrink-0`).
- Close `X` icon sitting off-center inside a circular button (stray padding or line-height offset).
- Stacked list titles zig-zagging horizontally because icon widths vary across rows.

