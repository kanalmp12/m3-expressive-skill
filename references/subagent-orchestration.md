# Subagent Orchestration for Better M3E Results

Use subagents deliberately to split parallel UI work, keep context clean, and run unbiased browser verification — without losing design consistency or introducing file conflicts.

---

## 1. When to Delegate vs. Do It Yourself

| Task | Best Choice | Why |
| :--- | :--- | :--- |
| 1–2 file tweak or quick CSS/token fix | Do directly | Delegation overhead exceeds edit time |
| 2+ independent screens/components (e.g., `/guide` + `/feedback`, modal + canvas exporter) | Parallel implementation subagents (`self` / coder) | Faster and keeps each context focused, **if file ownership is disjoint** |
| Broad repo/reference survey before refactoring | Read-only `research` subagent | Prevents flooding main context with file reads |
| Live UI, Dark/Light contrast, Shadow DOM & gesture check | `browser` subagent (lighter/faster model by default) | Separates builder from verifier and captures real screenshots |

---

## 2. Prompting Implementation Subagents (Zero Context Leakage)

A new subagent sees **nothing** of the parent conversation unless you pass it explicitly. Always include:

1. **Exact owned files (disjoint write scope):** Name the exact files this subagent may edit and tell sibling subagents not to touch shared files (`globals.css`, `AppShellClient.tsx`) simultaneously — or handle shared CSS updates in the parent after subagents finish.
2. **Required skill references to read first:** Point it directly to `.agents/skills/m3-expressive/SKILL.md` (plus `references/failure-playbook.md`, `references/color-and-dark-mode.md`, and `references/components-and-geometry.md`).
3. **5-Line Product Direction:** Include **Product, Character, World, Moments, Signature** so parallel subagents build one cohesive product instead of clashing styles.
4. **Hard guardrails:**
   - Use real `@m3e/react` / `@m3e/web` imports (`hasShadowRoot: true`), never hand-rolled lookalikes.
   - No `box-shadow` on `<m3e-shape>`, use `ring-inset` in scroll views, `handle-touch [&_svg]:pointer-events-none` on `M3eBottomSheet` header buttons, `currentColor` on monochrome SVGs, and decoupled semantic tokens instead of `<m3e-theme>` `secondary-container`.
   - Do **not** run `npm run build` in parallel from 3 subagents at once — let the parent run one unified `tsc --noEmit` + `npm run build` after all edits land.

---

## 3. Prompting Browser Verification Subagents

Never ask a browser agent to *"just check if it looks good."* Give it a deterministic verification script:

1. **Full 4-cell matrix:** Name exact routes, Desktop (`1280×800` or `1440×900`) and Mobile (`390×844`), toggling the real **Light** and **Dark** theme switch.
2. **Real interaction probes (not static screenshots):**
   - Click directly on the center of `<svg>` icons inside `M3eBottomSheet` header buttons.
   - Test hover-in/hover-out + active press on morphing pills/tiles (watch for flicker or square flashes).
   - Test horizontal chip rails with a real mouse drag (`mouse.down` -> `mouse.move` -> `mouse.up`) and verify `scrollLeft > 0` without firing an accidental chip click.
   - Verify form submit validation moves focus to the first invalid control.
3. **DOM & readability checks:**
   - Confirm every `<m3e-*>` tag has `shadowRoot !== null`.
   - Check console/hydration errors (`0` errors, `0` failed requests introduced) and horizontal overflow (`scrollWidth <= innerWidth`).
   - Run `contrast(el)` / `checkIconCenter(el)` (from [spacing-shape-and-readability.md](./spacing-shape-and-readability.md)) on key badges, buttons, and icons.
4. **Pause cleanly on blocks:** If gated by login, CAPTCHA, or user takeover of the browser tab, stop immediately and report rather than guessing or looping.

---

## 4. Parent Verification & Integration Rule

- **Never trust a subagent's "looks good" summary blindly:** Inspect the actual returned screenshots yourself (check dark-mode contrast, clipped rings, `///` textarea grips, off-center icons, and Thai tone-mark clipping).
- **One build gate:** After all implementation subagents finish, run `tsc --noEmit` + `npm run build` once in the parent before launching the browser verifier.
- **Reuse vs. respawn:** Resume an idle browser subagent for follow-up checks on the same flow; spawn a fresh subagent for an unrelated page or after major context drift.
