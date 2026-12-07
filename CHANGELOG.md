# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/), semantic versioning.

## [0.1.0] - 2026-12-06
### Added
- Tokens from the Figma “Design system” library, layer order, reset, base, utilities.
- Self-hosted Noto Sans (latin + latin-ext, 400/500/600/700) and Lucide sprite (52 icons).
- Components: button (primary, secondary, tertiary, danger; sm/md/lg; icon; caret), button group, form field,
  input, select, text area, checkbox, radio, menu/dropdown, confirmation slider, alert, toast, badge, spinner,
  progress, tooltip, modal, tabs, breadcrumb, pagination, card, table, toolbar and rich-text editor shell.
- Optional `js/lyceum.js` (modal, tabs, toast, dismiss, dropdown, confirmation slider).
- Showcase in `docs/` (one page per element, live contrast table, theme switcher), module style guide, starter template
  and a worked document-viewer module.
### Changed (vs Figma, for WCAG 2.1 AA)
- `--color-fg-placeholder` #9da5b4 → #656e7f, `--color-fg-subtle` #6d7688 → #656e7f.
- New `--color-border-control` (#7a8394) for input/checkbox/pagination borders.

## [0.2.0] - unreleased
### Added
- Breakpoints (Bootstrap values) as tokens and documentation; `docs/breakpoints.html`.
- `css/layout.css`: containers and a 12-column grid with responsive columns, offsets and `row-cols`; `docs/grid.html`.
- `css/utilities.css` (now generated): display, flexbox, gap, margin/padding, text alignment, sizing, type helpers, all with breakpoint variants; `docs/utilities.html`.
- Responsive tables: `.lyceum-table--stack` / `--stack-md` (container queries, cards with `data-label`) and `.lyceum-table__hide-below-*`.
- Full heading scale H1–H6 as fluid tokens (`--text-h1-size` … `--text-h6-size`), `.lyceum-h1`–`.lyceum-h6`, lead/body/small/caption/fineprint classes; `docs/typography.html` is now “Type scale”.
- `tools/build-layout.py` generator (dev-only).
- Themes: Lyceum Dark, OLED and Sunset (`css/themes.css`, `[data-theme]`, scopable to subtrees); `docs/themes.html`; docs theme switcher lists them.
- Tokens that decouple meaning from inversion: `--color-brand-solid-pressed`, `--color-success-solid-strong`, `--color-warning-solid-strong`, `--color-negative-solid-strong`, `--color-negative-solid-pressed`, `--color-neutral-solid`, `--color-scrim`, `--color-code-surface`, `--color-code-fg`.
### Changed
- Input, select, textarea, editor text is 16px on touch devices (`pointer: coarse`) to stop iOS zoom on focus.
- Bare `h1`–`h6` now follow the new scale. `.lyceum-gap-sm` / `.lyceum-gap-lg` are now real `gap` utilities (`--spacing-sm`, `--spacing-lg`) instead of setting `--lyceum-gap`; `.lyceum-text-right` is replaced by `.lyceum-text-end`.
### Pending (design)
- H1–H3, H5 and the lead style are derived (not in Figma).

## [0.1.1] - 2026-12-07
### Fixed
- Unchecked radios rendered filled: they match `:indeterminate` when no radio in the group is checked. Indeterminate styling is now checkbox-only.
- `<dialog>` modals were pinned top-left because the reset's `* { margin: 0 }` removed the UA `margin: auto`. Modals are centred again.
- Showcase: page-heading rules (`h2`/`h3`) leaked into modal and card titles, adding a top rule and extra padding.
- Showcase: navigation keeps its scroll position across pages, reveals the active link, and highlights it with a solid fill.
