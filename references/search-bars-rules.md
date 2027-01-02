# Reference Module: `search-bars-rules`

**Canonical skill:** [`skill.md`](../skill.md) (**Section 45**; deduplicated with `SearchUnroll` in `references/named-design-motion-rules.md`, `ForgivingSearch` in `references/ux-design-rules.md §7`, `AdaptiveTabBar` / `BottomSearchBar` in `references/mobile-navigation-and-fixes.md §42.1.4`, and `§39.0` Motion Tiers)
**Companion implementations:** `Gokulraj-templates/components/search/` & `Gokulraj-templates/previews/search.html`

---

## 1. Search Pattern Selection — Choose by Context

Pick the search pattern from **task primacy, viewport constraints, and corpus size**, never visual novelty:

| Pattern | Best Context | Hard Constraint |
|---|---|---|
| **Pill Search (Visible Field)** | Primary search on storefronts, docs, blogs, directories | **Default when search is a primary job.** Full state set visible without extra clicks. |
| **Expanding Search (Icon → Field)** | Secondary search in tight headers or editorial bars | Triggered by **click, tap, or keyboard focus ONLY — NEVER hover-only**. Expansion completes in **`<= 300ms`** (`§39.0`), preserves visible focus outline, and causes **zero layout jump** for sibling nav items. |
| **Command Palette (`⌘K` / `Ctrl+K`)** | Web apps, dashboards, IDEs, developer docs | **Accelerator layered on top of a visible search entry** (`§42.1.1`) — **never the sole search mechanism on commerce or marketing sites**. |
| **Name Pill Bottom Tab Search (Mobile)** | Mobile apps & app-like commerce (`375px`) | Lives in the bottom thumb-zone tab bar with a **labelled Name Pill active state** (`§42.1.5–42.1.6`) and expands smoothly into a `<300ms` search view without losing orientation. |
| **Autocomplete Search** | Large product catalogues, multi-category docs, media libraries | Structured empty-query hints + live grouped suggestions with match highlighting and full WAI-ARIA 1.2 combobox keyboard support. |

---

## 2. Command Palette Anatomy & Honesty Rules

Every command palette implementation must include:
1. **Focus containment:** Native `<dialog>` (`showModal()`) or verified focus trap with backdrop dismissal and `overscroll-behavior: contain` (`§42.2 P0.5`).
2. **Pinned auto-focused input:** Top input receives immediate focus on open (`font-size: max(16px, 1rem)`, `inputmode="search"`), never obscured by scrolling results.
3. **Grouped results with category labels:** Group actions/pages/items under clear semantic headings (`role="group"` with `aria-labelledby`), showing **Recents first** before typing.
4. **Per-row shortcut hints & `ESC` chip:** Display concise keyboard affordances (`↑↓ Navigate`, `↵ Open`, `ESC Close`) and per-row action shortcuts without cluttering narrow viewports.
5. **Platform-correct trigger hint:** Detect platform gracefully to display **`⌘K`** on macOS/iOS and **`Ctrl+K`** on Windows/Linux/ChromeOS (never hardcode `⌘K` for Windows users).
6. **Fuzzy Matching Honesty Rule:** Only label search as **"Fuzzy"** when it executes real **scored fuzzy matching** (ordered subsequence / edit-distance tolerance with boundary/prefix weighting and match-index highlighting). If an implementation only checks `includes()` / `startsWith()`, **label it honestly as substring or prefix filtering** — never call substring filtering "fuzzy".

---

## 3. Empty-Query Order, Suggestion Rows, States & Rotating Placeholders

### 3.1 Empty-Query Dropdown Priority Order
When a user focuses an empty autocomplete or command input, populate suggestions in this exact order:
1. **Recents** — persisted locally (e.g., `localStorage`) and **individually removable** via a labelled `>= 44px` clear/remove button.
2. **Trending / Popular** — render **ONLY from real application data** passed via explicit props/API. **Never fabricate fake "trending" searches** (`§38.12`, Rule #0); omit this section if real data is absent.
3. **Shortcut / Query Hints** — concise syntax or category tips (e.g., `"Filter by category"`, `"Jump to Orders"`).

### 3.2 Suggestion Row Anatomy
- **Primary title** with **match highlighting** (`<mark>` or high-contrast bold on matched character ranges).
- **One-line context subtitle** (category, path, price, or summary) truncated cleanly with ellipsis.
- **Searching status line** when async requests are in flight (`aria-busy="true"` + polite status text; never blank out previous results abruptly or leave an infinite spinner on error — pair with actionable retry per `§32`).

### 3.3 Complete State Set (Zero Auto-Return Timers)
Every search bar must visibly and reliably support all six states:
- `default` · `hover` (gated under `@media (hover: hover) and (pointer: fine)`) · `focus` (`:focus-visible` ring preserved) · `typing` · `filled + clear` · `loading`
- **No auto-return timers:** Never auto-collapse an expanded search bar or clear user input on a timer after inactivity.

### 3.4 Rotating Placeholder Rules
If a search field cycles example placeholder queries:
- Show **concrete domain example queries only** (e.g., `"Try 'linen blazer'"`, `"Try 'order #4821'"` — never vague marketing copy).
- **Pause immediately on focus OR hover**, and **stop permanently after the user's first interaction**.
- **Disable rotation completely under `prefers-reduced-motion: reduce`** (display one static concrete example).
- **Real `<label>` always present** (visible or `.sr-only` bound via `htmlFor`/`id`) — placeholder text is NEVER a substitute for a label (`§32`).

---

## 4. Doc-Verified WAI-ARIA 1.2 Combobox & Keyboard Accessibility Checklist

Verified against the **W3C ARIA Authoring Practices Guide (APG) Combobox Pattern** and **`§42.2` Mobile-Fix Rules**:

1. **Input attributes:** Keep DOM focus on the `<input>` with:
   - `role="combobox"`
   - `aria-expanded={isOpen}`
   - `aria-controls={listboxId}`
   - `aria-autocomplete="list"`
   - `aria-activedescendant={activeOptionId || undefined}`
   - `type="search"` and `inputMode="search"`
   - `font-size: max(16px, 1rem)` (prevents iOS Safari auto-zoom without disabling pinch-zoom).
2. **Popup listbox & options:**
   - Results container carries `id={listboxId}` and `role="listbox"` with an accessible label.
   - Each selectable row carries a unique `id`, `role="option"`, and `aria-selected={isActive}`.
   - Keep active option visible via `element.scrollIntoView({ block: "nearest" })`.
3. **Keyboard contract:**
   - `ArrowDown` / `ArrowUp` move the active option (wrapping cleanly or bounding predictably).
   - `Enter` executes the active option (or submits the query form if no option is active).
   - `Escape` closes the popup / dialog (or clears query if popup is closed) and **restores focus to the originating trigger button** when closing a palette or expanding search.
   - **Never animate keyboard-driven selection jumps** (`§36.4`) and **never block typing while an open/expand animation runs**.
4. **Live-region result announcement:** Include an `aria-live="polite"` + `aria-atomic="true"` status region announcing concise count updates (`"5 results for blazer"`, `"No matching results"`).
5. **Clear button craft:** Labelled (`aria-label="Clear search"`), **`>= 44×44px` hit target** (`>= 48px` on `@media (pointer: coarse)`), and **returns focus directly to the `<input>`** after clearing.

---

## 5. Known Gaps (Do Not Invent Until Verified)

The following advanced search capabilities are explicitly **out of scope of this reference** and must be researched and verified against domain data before implementation rather than improvised from short-form UI clips:
- **Voice & visual/camera image search entry** (microphone/camera permission flows, Web Speech API fallback, privacy disclosure).
- **Multi-facet filter rails & faceted search URL state** (combinatorial zero-result guards, mobile filter sheets, facet counts).
- **No-results recovery UX** (spell-correction telemetry, relaxed-query fallback, category escape hatches).
