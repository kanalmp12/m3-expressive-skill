# Do & Don't (Quick Reference)

Fast scan version of the rules. Reasons and fixes live in [failure-playbook.md](./failure-playbook.md).

## Layout & Containment

| Do | Don't |
| :--- | :--- |
| Weld related rows into one `.m3e-segmented-tile` stack (`28px` outer, `6px` inner, `3px` gap) | Scatter separate hairline-bordered boxes |
| Use `.m3e-connected-h` for 2-4 equal-weight choices, equal heights via `grid-cols-*` | Mix button heights or let long labels wrap one button taller |
| Inner radius = outer radius - padding | Reuse the parent radius on nested elements |
| Keep `3px` seams only inside connected groups, `>= 8px` between independent targets | Put `3px` gaps between unrelated controls |
| Center button/pill icons with `inline-flex items-center justify-center` + `shrink-0`, fixed icon box widths across list rows | Let icons squash, drift off-center on Thai/English labels, or use `items-center` on multi-line paragraphs |

## Shape & Color

| Do | Don't |
| :--- | :--- |
| Put organic shapes on focal icons, avatars, badges, empty states | Clip paragraphs or dense cards into polygons |
| Pass paired `containerColor` + `color` to medallions | Rely on `on-primary-container` outside a real `primary-container` |
| Keep semantic success/warning/error in their own tokens | Use `secondary-container` as "success green" under a warm `<m3e-theme>` |
| Use `currentColor` for monochrome icons | Hardcode `#0F172A` or `#FFF` fills |
| Pair `bg-inverse-surface` with `text-inverse-on-surface` | Use `text-white` on inverse surfaces |
| Use dark ink (`#2B1D00`) on bright yellow | Put white text on `#FBBC04` |
| Use `bg-surface-container-high` + ring for active tiles holding colorful art | Paint a solid brand fill behind yellow illustrations |

## Motion

| Do | Don't |
| :--- | :--- |
| Spatial springs for `transform` only | Overshooting curves on `border-radius` |
| Effects springs (no bounce) for color and opacity | Bounce a fade |
| Morph bounded radii (`28px -> 18px`) on `:active` or selection | Morph `9999px` on `:hover` |
| Explicit transitions (`transition-colors`, `transition-[transform,opacity]`) | Use `transition-all` or animate `width`/`height`/`top`/`left` |
| Reserve looping animation for real live/loading states | Add `animate-pulse`, `animate-ping`, or shimmer glows to static UI |
| Honor `prefers-reduced-motion` | Ship decorative motion without a reduced path |


## Elevation & Rings

| Do | Don't |
| :--- | :--- |
| Step tonal surfaces for depth | Add `box-shadow` / `shadow-*` to `<m3e-shape>` hosts |
| `ring-inset` inside scroll panes | Outset `ring-2` inside `overflow-*` containers |
| Move visible focus to the parent tile with `focus-within`, `focus:outline-none` on the bare input | Stack global `:focus-visible` outline and `focus:ring-2` on one field |

## Components & Web Components

| Do | Don't |
| :--- | :--- |
| Import real `@m3e/react` / `@m3e/web` components (`button`, `tabs`, `chips`, `progress-indicator`, `loading-indicator`, `shape`, `bottom-sheet`, `dialog`) | Hand-roll fake `<div>` / CSS lookalikes (`<div role="dialog">`, fake CSS spinners/bars, hand-drawn polygon SVGs) that mimic looks without M3E physics or ARIA |
| Disclose explicitly when a native primitive (`<dialog>`, `<input type="checkbox">`) is chosen for a specific UX reason | Silently pass off custom CSS/HTML clones as `@m3e/react` components |
| `handle-touch` + `[&_svg]:pointer-events-none` on `M3eBottomSheet` header buttons | Plain buttons in `slot="header"` |
| Override `m3e-bottom-sheet > [slot="header"]` margin to `8px` | Stack header padding on top of the built-in `16px` margin |
| Native `<dialog>.showModal()` for instant full-height forms | Start a typing flow at a `half` detent |
| Add `"use client"` to every file importing `@m3e/*` | Import M3E packages in Server Components |
| Style internals with `--md-sys-*` / `--m3e-*` tokens | Expect Tailwind classes to reach Shadow DOM |
| Valid shape names (`"7-sided-cookie"`) | Invented names (`"cookie-7"`) |

## Forms

| Do | Don't |
| :--- | :--- |
| `text-base` (16px) minimum on inputs | `text-sm` inputs that trigger iOS zoom |
| Native `<input type="checkbox">` + `<label>` (`min-h-[48px]`) | `<button role="checkbox">` |
| `autoCorrect="off" autoCapitalize="none" spellCheck={false}` on handles, URLs, codes | Autocorrect on identifiers |
| `resize-none [field-sizing:content]` on textareas | Browser diagonal resize grip |
| `aria-invalid="false"` when valid, `aria-describedby` to error only while shown | Omit `aria-invalid`, or reference hidden error text |
| Mouse drag-to-scroll with 4px threshold on chip rails | Touch-only `overflow-x-auto` rails |

## Typography & Scripts

| Do | Don't |
| :--- | :--- |
| `line-height` 1.5-1.6 and `letter-spacing: 0` on Thai and tall scripts | `tracking-tight` or `leading-none` on Thai |
| `tabular-nums` on timers, counters, IDs | Proportional digits that jitter |
| Baseline body + emphasized headings together | Bold everything |
| Sentence case labels | Uppercase tracked eyebrow labels on every box |

## Process & Copy

| Do | Don't |
| :--- | :--- |
| Write the 5-line direction (Product, Character, World, Moments, Signature) first | Jump into generic template chrome |
| Label unpublished values as project decisions | Pass invented dimensions off as M3 spec |
| Plain copy with concrete nouns; state comparison baseline (`+12% vs last month`) | Greeting headlines, `!`/`!!`, trailing periods on buttons, hype words |
| Consistent `16-18px` line icons in fixed-width columns | Emoji as nav/status icons or decorative sparkles |
| Consistent number format across the screen; `1` accent series per chart | Mixed decimals (`$48,210` vs `$124,860.40`), rainbow charts, fake card sparklines |
| Verify Desktop + Mobile x Light + Dark ([testing-and-verification.md](./testing-and-verification.md)) | Declare done after one viewport or one theme |
| 1-2 hero moments per screen | Expressive treatment on every element |
| Mirror live UI style in exported share images | Ship a generic poster beside an M3E modal |
