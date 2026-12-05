# Testing & Verification Instructions

Run this checklist before declaring any Material 3 Expressive screen done. Every step maps to a failure in [failure-playbook.md](./failure-playbook.md).

## 1. Test Matrix

| Axis | Values |
| :--- | :--- |
| Viewport | Desktop `1280x800` (or `1440x900`), Mobile `390x844` |
| Theme | Light, Dark (toggle the real theme switch, do not only emulate `prefers-color-scheme`) |
| Input | Mouse, touch emulation, keyboard only |
| Locale | Latin + any tall script the app supports (Thai, Lao, Khmer) |

Minimum run: 4 combinations (Desktop/Mobile x Light/Dark) per changed screen.

## 2. Static Checks (command line)

```bash
npx tsc --noEmit        # types
npm run build           # production build catches SSR and "use client" mistakes
npm run lint            # if configured
```

Quick grep audits (should return nothing or only justified hits):

```bash
# Hardcoded monochrome fills that vanish in dark mode
grep -rnE 'fill="#(0F172A|000|1F2937)"' src
# box-shadow on shape hosts
grep -rnE 'M3eShapeMedallion[^>]*shadow-' src
# Bent accent stripe slop
grep -rnE 'border-l-\[[0-9]+px\].*rounded' src
# bg-inverse-surface paired with text-white
grep -rnE 'bg-inverse-surface[^"]*text-white' src
# Outset rings inside scroll panes (review manually)
grep -rnE '(^|[ "])ring-2' src
# Fake hand-rolled widgets instead of real @m3e/react or native semantics
grep -rnE 'role="(dialog|checkbox|tablist|progressbar)"' src
```

## 3. Visual Checks (per matrix cell)

Full spacing, shape and contrast procedures: [spacing-shape-and-readability.md](./spacing-shape-and-readability.md).

1. Every icon and label reaches `3:1` (icons, large text) or `4.5:1` (body text) against its own container.
2. No icon uses `text-on-primary-container` on a neutral surface.
3. Selected, focused and error strokes are fully visible on all four sides, including inside scroll containers.
4. No rectangle around organic `<m3e-shape>` medallions.
5. Related rows read as one connected stack (`28px` outer, `6px` inner, `3px` gap), not as separate boxed cards.
6. No blank gap under sheet titles beyond `8px`.
7. Tall-script text keeps its vowels and tone marks unclipped.
8. Layout does not shift when counters, timers or character limits change (`tabular-nums`).

## 4. Interaction Checks

| Control | How to test | Pass condition |
| :--- | :--- | :--- |
| Sheet header close / theme button | Click the exact center of the `<svg>` icon | Action fires (needs `handle-touch` + `[&_svg]:pointer-events-none`) |
| Pill / tile morph | Hover in and out repeatedly, then press and hold | No flicker, no square corners, morph only on press or selection |
| Horizontal chip rail | Mouse-drag 180px, then plain-click one chip | Drag scrolls and inserts nothing; plain click inserts one chip; wheel scrolls horizontally |
| Toggle tile | Tab to it, press Space | Visible focus ring, state flips, label click also flips |
| Form submit | Submit empty, then valid | Focus moves to first invalid control, `aria-invalid` and `aria-describedby` set only while invalid |
| Reduced motion | Enable `prefers-reduced-motion: reduce` | No springs, morphs or shape transitions |
| Touch target | Inspect hit area on coarse pointer | At least `48x48px`, at least `8px` between independent targets |

## 5. Console & Network

- Zero console errors and zero hydration warnings on every tested route.
- No failed requests introduced by the change.

## 6. Automated Test Hooks (optional)

Playwright sketch for the two regressions that bite most often:

```ts
// 1. Header SVG click must reach the handler
await page.locator('[slot="header"] button svg').first().click();
await expect(sheet).toBeHidden();

// 2. Chip rail: drag must not click a chip
const rail = page.locator('[data-chip-rail]');
const box = (await rail.boundingBox())!;
await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2, { steps: 12 });
await page.mouse.up();
expect(await rail.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
await expect(textarea).toHaveValue('');
```

## 7. Reporting

When finishing, state which routes, viewports and themes were actually inspected. Do not claim a matrix cell was verified if it was not.
