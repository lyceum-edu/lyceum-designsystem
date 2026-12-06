# Lyceum design system

Plain-CSS design system for **Lyceum**, a free, open-source (GPL v3) school information system.
Built from the Figma library [“Design system”](https://www.figma.com/design/DejLRoDKQgosqVEUtVBvDg/Design-system).
Server-rendered HTML + HTMX friendly. **No build step, no framework, no CDN.**

```
css/        lyceum.css (entry), fonts.css, tokens.css, reset.css, base.css, components.css,
            components/*.css, utilities.css
fonts/      Noto Sans woff2, Latin + Latin Extended (SIL OFL)
icons/      Lucide SVGs actually used + sprite.svg (ISC)
js/         lyceum.js, optional behaviours (modal, tabs, toast, confirmation slider)
docs/       the showcase: static HTML + JS, one sub-page per element (open docs/index.html)
modules/    starter stylesheet for module authors
examples/   worked module example (document viewer)
tools/      dev-only helper (rebuild the icon sprite)
```

## Use it

Copy `css/`, `fonts/`, `icons/`, `js/` into Django’s `static/lyceum/` (keep `css/` and `fonts/` siblings), then:

```html
{% load static %}
<link rel="stylesheet" href="{% static 'lyceum/css/lyceum.css' %}">
<script src="{% static 'lyceum/js/lyceum.js' %}" defer></script>   <!-- optional -->
```

Pin a tagged release (`vMAJOR.MINOR.PATCH`) and copy its files. Nothing needs compiling.

## Showcase

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/docs/>. Every component has its own page with all states, copy-ready markup,
accessibility notes and (on *Accessibility*) a live WCAG contrast table. The header Theme switcher shows rebranding.
Use a web server, not `file://` (Firefox blocks fonts from parent folders).

## Naming (BEM, `lyceum-` prefix)

`.lyceum-block`, `.lyceum-block__element`, `.lyceum-block--modifier`. State: ARIA attribute first
(`aria-selected`, `aria-current`, `aria-invalid`, `aria-busy`), else `.is-*`.
`.is-hover/.is-active/.is-focus` exist only to render state matrices in docs.

## Layers

```css
@layer reset, tokens, base, components, utilities, modules;
```

## Theming

Everything reads custom properties from `tokens.css` (names match the Figma variables). Override a few
`--color-brand-*` tokens to rebrand; keep ≥4.5:1 for `--color-fg-on-solid` on `--color-brand-solid`.
All values are on `:root`, so a later `[data-theme="dark"]` block can redefine them.

## Modules

A module ships its own stylesheet (declared in its manifest, linked by the Core only when needed) and:
1. wraps all rules in `@layer modules`;
2. scopes every selector under `[data-lyceum-owner="<module-id>"]` and prefixes its classes with the module id;
3. uses only published tokens;
4. composes Core components by adding their classes, never overriding internals;
5. never styles bare elements or Core classes globally.

Starter: `modules/template/module.css`. Worked example: `examples/lyceum-documents/` (see `docs/module-viewer.html`).

## Browser support

Current stable Chrome, Edge, Firefox, Safari plus the previous major version. Requires `@layer`, `:has()`,
`color-mix()`, logical properties, container queries (all evergreen since 2023). No legacy fallbacks.

## Accessibility

Target WCAG 2.1 AA. Native elements first; visible `:focus-visible` everywhere; `prefers-reduced-motion`
respected; 44px touch targets on coarse pointers. **Where Figma values fail AA the tokens carry compliant
values**, see `FIGMA-NOTES.md`.

## Versioning & licence

Semantic versioning, see `CHANGELOG.md`. Code: GPL-3.0-or-later (`LICENSE`). Noto Sans: SIL OFL 1.1
(`fonts/OFL.txt`). Lucide icons: ISC.
