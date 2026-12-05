# NDS

Nikit Hamal's design system for webs and apps. Material 3 Expressive, minimal, compact, Poppins and Material Symbols. No shadows, no gradients, no emojis.

Live: https://nikithamal.github.io/design/

## What is here

| Path | Contents |
| --- | --- |
| `css/tokens.css` | One role vocabulary. Palettes: `oro` (mono), `neb` (M3X blue), `ember`, `moss`, `citrus`, `rose`, `teal` (generated from `--h` and `--c`). Light and dark. Space, corners, type, motion. |
| `css/shapes.css` | Generated. Expressive clip-path silhouettes and spring easings. |
| `css/base.css` `components.css` `forms.css` `overlay.css` `navigation.css` `data.css` | The component set. |
| `js/nds.js` | Theme, avatars, dialogs, menus, toasts, segmented indicator. No dependencies. |
| `foundations.html` `components.html` | Live reference. |
| `templates/` | Landing, dashboard, agent chat, settings and sign in. |
| `juice/` | Juice, the fruit-and-foil sibling: flavors, chrome type, SVG fruit, gradient lab, glass kit. Agent contract in `juice/JUICE.md`. |
| `juice2/` | Juice 2: the textured upgrade. Citrus flavors, six materials (gel, foil, glass, zest, lacquer, print), Fraunces display, mesh lab, type tester, three phone screens. Agent contract in `juice2/JUICE2.md`. |
| `oro/` | The Oro web replica as imported, and `oro/system.html`, its spec rendered with Oro's own CSS. |
| `ai/DESIGN.md` | The agent contract. Paste it into any coding agent. |
| `ai/RUBRIC.md` | Review rubric and the patterns that make a page look machine-made. |
| `tools/` | `gen-shapes`, `export-tokens` (JSON and Kotlin), `lint` (enforces the bans). |

## Use

```html
<html data-palette="oro" data-theme="light" data-density="compact">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/shapes.css">
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/components.css">
<button class="btn filled">Save</button>
```

Add `forms.css`, `overlay.css`, `navigation.css` and `data.css` as needed and `<script type="module" src="js/nds.js">` for behaviour.

## Rules

Tone, hairline and shape separate surfaces. Colour is a fill and its label from one role pair. Radii are finite, a pill is 28px. Springs on anything spatial, with reduced motion honoured. Copy is short.

## Develop

```
npm run check
npm run serve
```

`check` regenerates shapes and tokens and runs the linter. CI runs the same.

## Sources

Oro: Stormy `core/designsystem` and `StormyWeb`. M3X: NEBians `docs/M3X_DESIGN_SYSTEM.md`. Slop patterns and rubric structure: Contra Labs Frontier Design Benchmark.
