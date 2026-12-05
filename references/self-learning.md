# Self-Learning & Skill Evolution Protocol

This skill improves over time whenever an agent or collaborator uncovers a new Material 3 Expressive trap, `@m3e/web` quirk, or user correction. Follow this protocol so updates stay structured, verified, and free of bloat.

---

## 1. When to Capture a Lesson

Trigger a skill update **after** a fix is verified (never log unverified guesses) when any of these occur:
- **User UI correction:** The user flags a contrast failure, fake component, clipping bug, unreadable text, or AI-slop tell that existing rules did not prevent.
- **Repeated `@m3e/web` / Shadow DOM / CSS trap:** Debugging reveals a non-obvious framework, browser, or `@m3e/*` runtime quirk (e.g., adopted stylesheet specificity, slot behavior, theme token override).
- **Upstream package change:** Upgrading `@m3e/react` or `@m3e/web` introduces a new export, deprecated prop, or changed token.

**Do NOT log:** one-off product copy, app-specific business logic, or simple typos.

---

## 2. Deduplicate & Route to the Right File

Search existing `references/` first before adding anything. Keep `SKILL.md` concise — route details to the single matching file:

| What you learned | Target file |
| :--- | :--- |
| Failure post-mortem (`Symptom → Root Cause → Broken Pattern → Proven Fix`) | [failure-playbook.md](./failure-playbook.md) |
| Fast Do / Don't rule pair | [dos-and-donts.md](./dos-and-donts.md) |
| Static grep audit, DOM check, or Playwright assertion | [testing-and-verification.md](./testing-and-verification.md) |
| Spacing, corner radius, or contrast/readability rule | [spacing-shape-and-readability.md](./spacing-shape-and-readability.md) |
| `<m3e-theme>` or light/dark token rule | [color-and-dark-mode.md](./color-and-dark-mode.md) |
| `@m3e/web` Shadow DOM, sheet, form, or drag-rail recipe | [web-components-and-forms.md](./web-components-and-forms.md) |
| Reusable CSS utility or React primitive | `examples/m3e-expressive.css` or `examples/M3eExpressivePrimitives.tsx` |

Only edit `SKILL.md` if the lesson is a universal non-negotiable rule or introduces a new reference file.

---

## 3. Required Entry Format (`failure-playbook.md`)

Append new failures using the exact structure already used in [failure-playbook.md](./failure-playbook.md):

```markdown
## N. <Short Descriptive Title>

- **Symptom:** <What broke visibly or interactively>
- **Root Cause:** <Exact CSS, DOM, Shadow DOM, or token reason>
- **Broken Pattern:** <Short code/class snippet that failed>
- **Proven Fix:** <Exact verified fix>
```

---

## 4. Upstream Sync & Safe Persistence

1. **Detect skill location:** Check project `.agents/skills/m3-expressive` first, then global `~/.gemini/config/skills/m3-expressive` or `~/.claude/skills/m3-expressive`.
2. **Syncing from upstream (when requested):**
   - If the skill folder has `.git`, run `git -C <skill-dir> pull --ff-only`.
   - Otherwise re-run `npx skills update` or `claude plugin update m3-expressive@m3-expressive`.
3. **Persisting new lessons:**
   - **Project-local `.agents/skills/m3-expressive`:** Edit directly, validate JSON if `.claude-plugin/` changed, and include in the project's git workflow.
   - **Global skill directory or standalone repo (`kanalmp12/m3-expressive-skill`):** Summarize the proposed lesson and **ask the user for confirmation** before writing outside the current workspace or committing/pushing to GitHub.
   - Bump the patch version in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` when publishing a meaningful update to the upstream skill repo.
