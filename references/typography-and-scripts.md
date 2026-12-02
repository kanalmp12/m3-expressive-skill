# Typography Scale & Tall-Script (Thai / SEA / CJK) Readability

Material 3 Expressive expands Material 3's 15 baseline text styles into **30 styles** by adding bold/heavy `*-emphasized` variants for scannable hierarchy while keeping neutral body copy calm and legible.

---

## 1. M3 Expressive Type Scale Overview

| Role | Sizes (`Large` / `Medium` / `Small`) | Baseline Weight | Emphasized Use Case |
| :--- | :--- | :--- | :--- |
| **Display** | `57px` / `45px` / `36px` | `400` | Hero counters, scoreboard numerals (`tabular-nums`) |
| **Headline** | `32px` / `28px` / `24px` | `400` | Screen titles, sheet/dialog headers |
| **Title** | `22px` / `16px` / `14px` | `400–500` | Card headers, section titles (`Title Medium` emphasized) |
| **Body** | `16px` / `14px` / `12px` | `400` | User comments, descriptions, helper notes (`Body Large` = `16px` stops mobile zoom) |
| **Label** | `14px` / `12px` / `11px` | `500` | Buttons, tabs, chips, compact counters (`*-emphasized` `600–700`) |

### Expressive Hierarchy Principles
1. **Emphasized contrast:** Pair `Title` / `Headline` (`600–700`) with calm `Body` / `Label` (`400–500`) in `on-surface-variant` so users scan sections quickly without bloated card chrome.
2. **Avoid uppercase tracked eyebrow slop:** Prefer natural sentence case for labels, chips, and headings (`Quick notes`, `Send Buzz`) rather than `UPPERCASE TRACKED LABELS` on every box.
3. **Tabular Numerals:** Apply `tabular-nums` (`font-variant-numeric: tabular-nums`) on every live counter, timer (`25s`), point score, character limit (`42/280`), and member ID so layout never shifts as digits update.
4. **Optical Sizing & Wrapping:**
   - Enable `font-optical-sizing: auto` on variable fonts (Plus Jakarta Sans, Roboto Flex).
   - Set `text-wrap: balance` on headings (`h1, h2, h3`) and `text-wrap: pretty` on paragraphs.

---

## 2. Thai & Tall-Script Readability Rules

Scripts with stacked above/below vowels and tone marks (Thai, Lao, Khmer, Burmese, Vietnamese) clip easily under tight Latin defaults. Enforce these rules everywhere non-Latin text can appear:

1. **Preserve vertical breathing room:** Keep `line-height` at `1.45–1.6` (never `leading-none` on multi-line Thai copy or tight badges containing tone marks like `้`, `็`, `ิ`, `ี`, `ุ`).
2. **Never use negative letter-spacing on Thai:** Do **not** apply Tailwind `tracking-tight` (`-0.025em`) or `-0.25px` Display tracking to Thai text — negative tracking breaks vowel-cluster and tone-mark alignment over consonants. Keep `letter-spacing: 0` on Thai classes:
   ```css
   .thai-safe {
     line-height: 1.55;
     letter-spacing: 0;
   }
   ```
3. **Font Pairing & Toast Consistency:** Always configure `--font-sans` with a clean Latin + Thai variable font stack (`Plus Jakarta Sans` + `Noto Sans Thai` / `IBM Plex Sans Thai`) and explicitly inherit `--font-sans` into third-party portals (toasts, `<m3e-theme>` `--md-sys-typescale-font`, Canvas 2D draw calls) so toast notifications and exported share images match the app's voice.
4. **Never clip glyphs with `overflow-hidden` on tight single-line labels:** Give `truncate` rows subtle vertical padding (`py-0.5` or generous `leading-snug`) so upper tone marks (`ไม้ไต่คู้`, `ไม้โท`) never graze the clip box.
