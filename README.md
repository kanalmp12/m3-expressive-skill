# Material 3 Expressive (`m3-expressive`) Agent Skill

A production-hardened **Material 3 Expressive (M3E)** skill for AI coding agents and human collaborators building web apps and mobile-first interfaces with **React, Next.js, Tailwind CSS v4, and `@m3e/react` / `@m3e/web`**.

Distilled from real-world shipping failures, dark-mode contrast regressions, Shadow DOM traps, and iterative UI audits — so teams and AI agents ship authentic Material 3 Expressive craft on the first pass instead of generic AI-generated boxes.

![Material 3 Expressive Showcase](./assets/showcase-hero.png)

## Showcase (Built with This Skill)

Real production views built using these M3 Expressive tokens, connected segmented tiles, organic shape medallions, wavy progress indicators, and Canvas 2D share cards across Light & Dark themes:

| Desktop Dashboard & Wavy Progress (Light) | Editorial Step Cards & Shape Medallions (Light) |
| :---: | :---: |
| ![Desktop Mission Center](./assets/showcase-desktop-light.png) | ![Playbook Editorial Cards](./assets/showcase-playbook-light.png) |
| Connected tabs, organic `7-sided-cookie` medallion, daily quest cards & `M3eLinearProgressIndicator` (`wavy`) | `12-sided-cookie`, `4-leaf-clover`, `7-sided-cookie` & `sunny` medallions with calm editorial rhythm |

| Mobile M3E Bottom Sheet & Connected Stack (Dark) | IG Story Share Modal & Exported M3E Graphic |
| :---: | :---: |
| ![Mobile Dark Menu Sheet](./assets/showcase-mobile-sheet-dark.png) | ![Story Share Card](./assets/showcase-story-card.png) |
| Dark-mode tonal tiles, circular header pills (`handle-touch`), organic Explore medallions & `.m3e-segmented-tile` | Scalloped cookie avatar frame, `28px` tonal cards, warm/dark palette & Canvas 2D export parity |

## Without vs. With This Skill (Real Web Traps Caught)

| Task / Scenario | Unassisted Model Output | With `m3-expressive` |
| :--- | :--- | :--- |
| **Warm/yellow `<m3e-theme>` in Dark Mode** | Uses `text-error` or `text-on-primary-container` on dark tiles → pale pink-on-yellow hearts or invisible dark-brown icons | Pairs `#FBBC04` + `#2B1D00` explicitly, keeps dark neutral inks readable (`text-on-surface`), isolates semantic green tokens |
| **Animated pill morph button** | Animates `rounded-full` (`9999px`) on `:hover` with a bouncy spring → jagged `0px` square snap & cursor flicker | Morphs bounded radii (`28px → 18px`) on `:active` press using a no-overshoot curve while reserving bounce strictly for `scale` |
| **Organic `<m3e-shape>` medallion elevation** | Adds Tailwind `shadow-md` → draws an ugly rectangular shadow box around the clover/cookie clip-path | Keeps `<m3e-shape>` shadow-free (`drop-shadow` or tonal step contrast) so organic contours stay crisp |
| **`M3eBottomSheet` header close/toggle icon** | Plain button inside `slot="header"` → clicks on the `<svg>` icon silently swallowed by drag handler | Adds `handle-touch [&_svg]:pointer-events-none` and overrides double `16px` slot margin cleanly |
| **Focus & selection rings inside scroll panes** | Outset `ring-2` + global `:focus-visible` → left/right strokes sliced off by `overflow-y-auto` & double outlines | Uses `ring-inset ring-2`, `focus:outline-none` inside `focus-within:ring-inset` tiles, and native `peer-focus-visible` toggles |
| **Horizontal quick-note chip strip** | Plain `overflow-x-auto` → touch-only; desktop mouse drags select text or misfire chip clicks | Scaffolds `useMouseDragScroll()` (`4px` drag threshold, click suppression, non-passive vertical-to-horizontal wheel scroll) |
| **Sibling component choice & M3E dimensions** | Guesses plausible radii/heights or stacks generic hairline boxes | Checks sibling-choice matrix (`components-and-geometry.md`), welds rows into `.m3e-segmented-tile`, and labels custom choices clearly |

## What Is Inside

```text
m3-expressive-skill/
├── .claude-plugin/
│   ├── marketplace.json                  # Claude Code marketplace catalog manifest
│   └── plugin.json                       # Claude Code plugin metadata
├── SKILL.md                              # Core rules, spec contract, bootstrap workflow & checklist
├── assets/                               # Showcase screenshots & composite hero banner
├── references/
│   ├── craft-and-unslop.md             # 5-line product direction, tinted neutral ramps, copy/icon/chart & motion craft
│   ├── components-and-geometry.md        # Sibling-choice matrix, exact M3E dp/px tables & restraint rules
│   ├── spacing-shape-and-readability.md  # 4px spacing scale, per-component corner shapes, contrast & readability checks
│   ├── subagent-orchestration.md         # Rules for parallel coder & browser verification subagents
│   ├── dos-and-donts.md                  # Quick Do / Don't tables by topic
│   ├── testing-and-verification.md       # Test matrix, grep audits, interaction checks, Playwright hooks
│   ├── self-learning.md                  # Protocol for capturing new verified failures & updating the skill
│   ├── failure-playbook.md               # 12 real production failure post-mortems & exact fixes
│   ├── color-and-dark-mode.md            # Semantic tokens, <m3e-theme> traps, dark-mode contrast guards
│   ├── shapes-motion-and-layout.md       # 35-shape system, segmented stacks, springs, anti-flicker rules
│   ├── web-components-and-forms.md       # @m3e/web Shadow DOM, sheets, inset rings, forms, mouse drag rails
│   └── typography-and-scripts.md         # 30-style M3E type scale & tall-script (Thai/SEA/CJK) readability
└── examples/
    ├── m3e-expressive.css                # Drop-in CSS utilities (.m3e-segmented-tile, .m3e-connected-h, springs)
    └── M3eExpressivePrimitives.tsx       # Drop-in React primitives (M3eSegmentedSection, M3eShapeMedallion, useMouseDragScroll)
```

## Installation

### Option 1: Project-Scoped (Recommended for Collaborators)
Add this skill to your repository so every collaborator and agent automatically inherits the same Material 3 Expressive standards:

```bash
# Antigravity / standard .agents workspace
git clone https://github.com/kanalmp12/m3-expressive-skill.git .agents/skills/m3-expressive
```

Or copy the folder into your team repo without nested `.git` metadata:

```bash
git clone --depth 1 https://github.com/kanalmp12/m3-expressive-skill.git /tmp/m3-expressive
rm -rf /tmp/m3-expressive/.git
mkdir -p .agents/skills
mv /tmp/m3-expressive .agents/skills/m3-expressive
```

### Option 2: Machine-Global Installation

```bash
# Antigravity global skills
git clone https://github.com/kanalmp12/m3-expressive-skill.git ~/.gemini/config/skills/m3-expressive

# Claude Code / Codex / Cursor (adjust path to your agent's skills directory)
git clone https://github.com/kanalmp12/m3-expressive-skill.git ~/.claude/skills/m3-expressive
```

### Option 3: `skills` CLI

```bash
npx skills add kanalmp12/m3-expressive-skill
```

### Option 4: Claude Code Marketplace

```bash
claude plugin marketplace add kanalmp12/m3-expressive-skill
claude plugin install m3-expressive@m3-expressive
```

## Quickstart in Your Web App

### Automatic Setup (Recommended)
Once the skill is installed, you do **not** need to install packages or copy starter files by hand. Just prompt your coding agent:

> "Use the `m3-expressive` skill to set up Material 3 Expressive in this project and build/redesign `<your screen or component>`."

On first run, the agent automatically checks your workspace and:
1. Detects your package manager and installs `@m3e/react` + `@m3e/web` if missing (skipped for pure HTML/CSS apps).
2. Wires [`examples/m3e-expressive.css`](./examples/m3e-expressive.css) into your global stylesheet if the `.m3e-segmented-tile` and spring tokens are missing.
3. Scaffolds [`examples/M3eExpressivePrimitives.tsx`](./examples/M3eExpressivePrimitives.tsx) into your shared components folder matching your project aliases.

### Manual Setup (Optional)
If you prefer to wire the starters yourself without an agent:
1. Install the M3E Web Components & React wrappers (optional if using pure CSS + Tailwind):
   ```bash
   npm install @m3e/react @m3e/web
   ```
2. Copy [`examples/m3e-expressive.css`](./examples/m3e-expressive.css) into your global stylesheet (`globals.css`).
3. Copy [`examples/M3eExpressivePrimitives.tsx`](./examples/M3eExpressivePrimitives.tsx) into your shared components folder.

## Updating

| Install method | Update command |
| :--- | :--- |
| `git clone` | `git -C <skill-path> pull` |
| Copied without `.git` | Re-copy the folder from this repo |
| `skills` CLI | `npx skills update` |
| Claude Code Marketplace | `claude plugin update m3-expressive@m3-expressive` |

Updates are never automatic. Updating only changes the instructions your agent reads, never your app code.

## Highlights from the Failure Playbook

Every rule in [`references/failure-playbook.md`](./references/failure-playbook.md) exists because it broke in real life:

- **`<m3e-theme>` Dark-Mode Token Clashes:** Why `bg-primary-container` and `text-on-primary-container` can become unreadable in Dark Mode with warm/yellow seed colors, and how to isolate semantic tokens.
- **Hover Morph Flicker & Zero-Radius Snapping:** Why animating `rounded-full` (`9999px`) with a bouncing spring breaks corner rendering and causes hover boundary oscillation.
- **`<m3e-shape>` Square Shadow Artifacts:** Why `box-shadow` draws a rectangle around `clip-path` shapes.
- **`@m3e/web` Bottom Sheet SVG Click Hijacking:** Why clicking an `<svg>` icon inside `slot="header"` silently fails (`SVGElement` vs `HTMLElement` check) and the exact 2-class fix.
- **Clipped Focus Rings & Double Outlines:** Switching to `ring-inset` inside scroll panes and reconciling global `:focus-visible` with Tailwind focus rings.
- **Desktop Mouse Drag-to-Scroll:** Adding 4px-threshold pointer dragging + non-passive wheel scrolling to horizontal chip rails without breaking chip clicks.

## License & Credits

MIT — see [LICENSE](./LICENSE).

Anti-slop craft principles in [`references/craft-and-unslop.md`](./references/craft-and-unslop.md) are adapted from [unslop](https://heydamir.design/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
