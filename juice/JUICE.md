# Juice

Juice is the loud sibling of NDS. Same bones (Poppins, Material Symbols Rounded, finite radii, springs, no shadows), but colour is the point: lacquered fruit, foil and chrome gradients, glass over a moving metallic canvas. It lives at `/juice` and never changes NDS or Oro.

Paste this file into any coding agent before it builds a Juice screen.

## Hard bans

- No box-shadow, text-shadow or drop-shadow. Depth comes from gradient rims, gloss and blur.
- No emojis. Fruit are drawn (SVG, CSS gradients), icons are Material Symbols Rounded.
- No blue or purple. Hues stay between red and green (6 to 150 in OKLCH). The lab clamps this.
- No LIVE badges, no uppercase eyebrows, no numbered sections.
- No image generation. Every picture is code.
- No taglines or helper text under headings. If a screen needs them, fix the layout.
- No ring around an avatar. Avatars are orbs.
- Files stay at or under 1,000 lines.

## Setup

```html
<html data-theme="dark" data-flavor="tangerine">
<script src="js/init.js"></script>   <!-- in head: sets theme and flavor before first paint -->
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/art.css">
<link rel="stylesheet" href="css/ui.css">
```

Theme is `data-theme="light|dark"`. Flavor is `data-flavor` with `tangerine`, `mango`, `lime`, `strawberry`, `watermelon`, `peach`. Both persist in `localStorage` under `nds.theme` and `nds.flavor`. A swap never flickers: `init.js` runs before paint, and `html.swap` disables every transition for the two frames of the change. The reveal itself is a View Transition with a circle from the pointer.

## Tokens

One flavor is a hue pair and a chroma: `--h`, `--h2`, `--c`. Everything else derives.

| Token | Use |
| --- | --- |
| `--fruit-50` to `--fruit-900`, `--fruit` | Flavor ramp. `--fruit` is the base at L .74. |
| `--on-fruit` | Text on any fruit fill. |
| `--leaf`, `--berry`, `--sun` | Fixed accents for orbs and status. |
| `--metal`, `--metal-soft`, `--chrome`, `--steel`, `--gloss` | Banded gradients. Foil needs a hard band in the middle, never a two stop fade. |
| `--bg`, `--s1` to `--s3`, `--ink`, `--ink-2`, `--ink-3`, `--line`, `--line-2` | Surfaces and text per mode. |
| `--glass`, `--glass-2`, `--glass-line`, `--rim` | Glass fill, its hairline, the gradient rim. |
| `--r-xs` to `--r-3xl`, `--r-pill` | 8, 12, 16, 22, 28, 36, 48, 60. |
| `--std`, `--emph`, `--spring`, `--spring-soft` | Easing. Springs for anything that moves in space. |

## Surfaces

- `.rim` draws a gradient hairline with a mask. `.rim.live` adds a travelling highlight on hover and focus.
- `.glass` is a translucent fill with blur and saturation. Put it over colour, never over flat paper.
- Cards in the kit are glass tinted by 10 percent of `--fruit`, with a rim.
- `.orb` is a lit sphere. Variants: `berry`, `leaf`, `sun`, `cream`, `ink`, `chrome`, `metal`. Add `flat` to drop the conic sheen.
- `.slice` is a citrus slice and follows the flavor. Put `data-flavor="lime"` on it for a lime.
- `[data-fruit="strawberry|cherries|wedge|drop"]` is filled with inline SVG by `js/fruit.js`.

## Components

Buttons: `.btn` with `.gel` (primary), `.steel`, `.ink`, `.glass`, `.line`, `.soft`, `.ghost`. Sizes `.sm`, `.lg`, `.icon`. One gel per view.
Controls: `.chip[aria-pressed]`, `.badge`, `.switch[role=switch]`, `.slider`, `.seg[data-seg]` with a sliding gel indicator.
Fields: `.field` with `.control` or `.select`. A select is a trigger plus a `.listbox` of `.opt`. The listbox is nearly opaque so nothing bleeds through it.
Overlays: `.pop[data-pop]` menu, `.scrim > .dialog`, `[data-tip]` tooltip, toasts through `data-toast`.
Data: `.bar`, `.ring`, `.tbl`, `.steps`, `.acc`, `.skel`, `.pulse-ring`.
Chat: `.composer` (textarea that grows, attach chips, model select that opens upward, gel send), `.bubble.me`, `.bubble.ai`, `.typing`.

## Gradient lab

`#lab` generates foil, chrome, mesh and conic gradients from hue, bands, angle and chroma, and copies the CSS. Foil alternates light and dark OKLCH stops with a small hue drift per stop. Chrome is the same at about 5 percent chroma. Mesh stacks radial gradients over a base. Conic closes the loop on its first stop.

## Layout and type

Poppins 700 with tight tracking for display (-.065em), 600 for titles, 400 for body at 15 over 24. Instrument Serif italic is one accent word per heading at most, set in a span, never in an `h` as `em`. Targets are 44px. The kit is a 12 column bento with 16px gaps. Under 960px every card is full width.

## Review

Squint at the page: is colour doing the work, or is it a cream page with orange buttons? Check both modes and two flavors. Toggle the theme and watch for a flash. Tab through the page. Resize to 390px and look for sideways scroll. Run `npm run check`.
