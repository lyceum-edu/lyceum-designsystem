# Figma review notes

Source: Figma “Design system” library (`DejLRoDKQgosqVEUtVBvDg`, page “Page 1”, 38 component frames).
The two app frames from the original brief (schedule, lesson detail) and their shell, timetable, calendar,
drawer and event list are **not in this library**, so they are not built yet. This library is the source of truth.

## Inconsistencies and gaps
- `--color-brand-action` and `--color-brand-solid` are both #1d79a7 (Modal uses the former). Kept both; prefer `brand-solid`.
- Input text is 13px (`Input/Text`) while body is 14px (resolved for touch: 16px on `pointer: coarse`, desktop stays 13px); Button/Large has no published text style (16/24 assumed).
- Button/Medium is weight 500 in Figma; the brief said 600. Figma used. Small is 600.
- Tokens used in components but missing from the brief: `border-strong`, `brand-fg-strong`, `*-fg`, `*-text-strong`,
  `*-border`, `*-on-inverse`, `negative-solid/subtle/border`, `surface-inverse`, `fg-inverse(-muted)`, sizes (`control-lg/xl`,
  `icon-md/lg`, `choice-box/mark`, `dialog-*`, `toast`, `alert`, `card`, `track`, `editor`, …), `spacing-4xl`.
- Derived (not in Figma): `--color-negative-solid-strong` (danger hover), `--color-border-control*`, `--color-focus-*`, `--size-touch-target`.
- Neutral subtle badge has no fill in Figma; shipped with `surface-muted` so it reads on any surface.
- Button disabled in Figma is a tint; shipped as 55% opacity.
- Tab selected/hover colours, menu item sizes and tooltip padding were measured from screenshots (no variable data).

- Only Heading H4 (28/36) and H6 (20/28) exist as text styles. H1–H3, H5 and the lead style are derived (4px steps) and need confirming. No breakpoints or layout grid are defined in the library; Bootstrap’s values were used as requested.

## Cannot be built accessibly exactly as drawn
See `docs/accessibility.html`: placeholder and subtle text contrast, input border contrast (1.4.11),
confirmation slider (drag only), colour-only status in badges/progress, native select popup not themable.

## Themes (not in Figma)
Lyceum Dark, OLED and Sunset are derived by us from the Figma tokens and are **not** part of the Figma library.
They need design review. The extra tokens (`*-solid-strong`, `*-pressed`, `--color-scrim`, `--color-code-*`) are
additions so solid fills, backdrop and code blocks stay correct when surfaces invert.
