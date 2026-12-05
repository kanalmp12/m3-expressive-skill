# `@m3e/web` Shadow DOM, Sheets, Forms & Desktop Drag UX

Engineering reference for combining `@m3e/react` / `@m3e/web` Lit Web Components with React, Next.js App Router, native `<dialog>`, and accessible forms.

---

## 0. Never Fake `@m3e/react` / `@m3e/web` Components

Do **not** hand-roll CSS/HTML lookalikes to avoid importing `@m3e/react` or `@m3e/web`. Copying the visual silhouette without the real component loses M3E spring physics, wavy/morphing animations, state-layer ripples, keyboard navigation, and ARIA state machines — producing brittle slop that wastes the user's review time.

- **Always use the real package export when it exists:**
  - Actions & groups: `@m3e/react/button`, `button-group`, `split-button`, `segmented-button`, `icon-button`, `fab`, `fab-menu`
  - Navigation & tabs: `@m3e/react/tabs`, `nav-bar`, `nav-rail`, `nav-menu`, `search`
  - Feedback & shapes: `@m3e/react/progress-indicator`, `loading-indicator`, `shape`, `snackbar`, `badge`, `tooltip`
  - Containment & inputs: `@m3e/react/bottom-sheet`, `dialog`, `card`, `list`, `chips`, `checkbox`, `switch`, `radio-group`, `slider`, `select`, `form-field`, `theme`
- **No silent substitutions:** If you ever need a native HTML primitive instead (e.g., `<dialog>.showModal()` for an immediate full-height `94dvh` sheet without intermediate detents, or native `<input type="checkbox">` inside a custom connected `.m3e-segmented-tile` toggle row), state explicitly that it is a deliberate native primitive for that behavior rather than pretending it is an `@m3e/react` component.

---

## 1. `@m3e/react` & Shadow DOM Integration

1. **Strict `"use client"` boundary:** Every file importing `@m3e/web` or `@m3e/react` registers browser custom elements and MUST start with `"use client";`.
2. **Tailwind cannot style Shadow DOM internals:** Classes passed via `className` only style the custom element's **host box** (`width`, `margin`, `grid-area`). Customize Shadow DOM internals exclusively via `--md-sys-*` / `--m3e-*` CSS custom properties or documented `::part(...)` selectors.

### `M3eBottomSheet` Essential Workarounds
`@m3e/web/bottom-sheet` exhibits two quirks you must handle on every sheet:

1. **SVG Icon Click Hijacking in `slot="header"`:**
   - The internal `_headerSwipeInputFilter` rejects pointer events whose `target` is an `SVGElement` unless marked `.handle-touch`.
   - **Required fix on every header `<button>` / `<a>`:**
     ```tsx
     <button
       type="button"
       onClick={onClose}
       className="handle-touch inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high [&_svg]:pointer-events-none"
     >
       <X className="h-5 w-5" aria-hidden="true" />
     </button>
     ```
2. **Double Margin Below Header Slot:**
   - `@m3e/web` injects `margin-block-end: var(--m3e-bottom-sheet-padding-block)` (`16px`) on `[slot="header"]`.
   - Override cleanly in global CSS and skip redundant `pb-*`/`mt-*`:
     ```css
     m3e-bottom-sheet.custom-sheet > [slot="header"] {
       margin-block-end: 8px;
     }
     ```

---

## 2. Full-Height Mobile Sheets Without Drag Friction (`<dialog>`)

When a mobile sheet holds a comment stream, compose box, or form that users want immediately at full height (instead of stopping at a `half` detent), prefer a native top-layer `<dialog>`:

```tsx
useEffect(() => {
  const dialog = dialogRef.current;
  if (!dialog) return;
  dialog.setAttribute("closedby", "any");
  if (open && !dialog.open) dialog.showModal();
  else if (!open && dialog.open) dialog.close();
}, [open]);
```
- Pair with `overscroll-behavior: contain` on `dialog:modal` and `dialog::backdrop` so page content underneath never scrolls (avoid hacky `body { overflow: hidden }` toggles when `<dialog>` handles top-layer focus/scroll locking).
- Include a lightweight pointer-outside fallback listener when `!("closedBy" in HTMLDialogElement.prototype)` (Safari).

---

## 3. Connected M3E Forms & Accessibility

### Visual & Ergonomic Rules
- **Borderless Tonal Input Stack:** Group related inputs into `.m3e-segmented-tile` containers (`bg-surface-container px-4 py-3`, stacked with `gap-[3px]`) using `focus-within:bg-surface-container-high focus-within:ring-2 focus-within:ring-inset focus-within:ring-[brand]` on each tile, while setting `focus:outline-none` on the inner bare `<input>` / `<textarea>` so global `:focus-visible` outlines never create double concentric strokes.
- **No `overflow-y-auto` Stroke Cropping:** Always use **`ring-inset`** (`focus-within:ring-inset`, `ring-inset ring-2`) inside scrollable sheets and drawers so left/right borders never clip.
- **Prevent Mobile Safari Zoom:** Keep `text-base` (`>= 16px`) on all `<input>`, `<select>`, and `<textarea>` controls.
- **No Diagonal Browser Resize Grip:** Use `resize-none [field-sizing:content] min-h-[88px] max-h-[180px]` on textareas so they expand smoothly with content without an ugly bottom-right resize hatch.

### HTML Semantics & Validation Rules
- **Native Checkbox Toggle Tiles:** Replace custom `<button role="checkbox">` widgets with a real `<input id={verifyId} type="checkbox" className="peer sr-only" />` followed immediately by `<label htmlFor={verifyId} className="... peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">` (`min-h-[48px]`).
- **Identifiers vs. Prose:** Set `autoCorrect="off"`, `autoCapitalize="none"`, and `spellCheck={false}` on `@handle`, username, URL, and code inputs (`autoComplete="username"` / `"url"`). Leave defaults on for comment/feedback textareas.
- **Accessible Error Sync:**
  - Keep `aria-invalid={errorText ? "true" : "false"}` explicitly set (never omit when valid, as Firefox/Safari otherwise announce empty `required` fields prematurely).
  - Point `aria-describedby` at the error alert (`role="alert"`) **only while `errorText` is active**; otherwise point to helper/hint text.
  - Validate on submit (`noValidate` + explicit JS check), route `.focus()` directly to the first invalid control, and clear the error on input once valid.

---

## 4. Mouse-Draggable Horizontal Chip Rails (`.useMouseDragScroll`)

Plain `overflow-x-auto` chip strips fail on desktop because clicking and dragging with a mouse triggers text selection or button clicks instead of horizontal scrolling.

**Required pattern (see [`examples/M3eExpressivePrimitives.tsx`](../examples/M3eExpressivePrimitives.tsx)):**
1. Attach window-scoped `pointermove` / `pointerup` on `pointerType === "mouse"` (`button === 0`).
2. Only engage scrolling after moving **`> 4px` horizontally** so normal chip clicks fire normally.
3. Call `rail.scrollLeft = startScrollLeft - dx` cleanly and flip a short-lived `suppressChipClick` flag on release after a drag so dragging never accidentally triggers `onClick`.
4. Attach a `{ passive: false }` `wheel` listener to map vertical mouse-wheel scrolling (`deltaY`) to `rail.scrollLeft` when `scrollWidth > clientWidth`.
5. Style with `select-none cursor-grab` (`cursor-grabbing` while dragging), `draggable={false}` on child buttons, hidden scrollbars, and a soft right-edge mask fade:
   `[mask-image:linear-gradient(to_right,black_0%,black_90%,transparent_100%)]`.
