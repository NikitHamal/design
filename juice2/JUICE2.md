# Juice 2

Juice 2 is the textured sibling of Juice. Same hard rules, more material. Colour is citrus, surfaces are gel, foil, glass, zest, lacquer and print, and depth is gloss, rim, bounce light and grain. It lives at `/juice2` and never changes NDS, Oro or Juice.

Paste this file into any coding agent before it builds a Juice 2 screen.

## Never

- A shadow: no box-shadow, text-shadow or drop-shadow. Depth is built from layers.
- An emoji. Fruit are drawn in SVG, icons are inline line SVG.
- Blue or purple. Flavor hues stay between 6 and 140 in OKLCH.
- A LIVE badge, an uppercase eyebrow, a numbered section.
- A tagline or helper text under a heading. Fix the layout instead.
- A generated image. Every picture is code.
- A ring around an avatar. Avatars are filled.
- A file over 1,000 lines.

## Setup

```html
<html data-theme="dark" data-flavor="blood">
<script src="js/init.js"></script>
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/materials.css">
<link rel="stylesheet" href="css/ui.css">
<div class="stage"><i class="m1"></i><i class="m2"></i><i class="m3"></i><i class="sweep"></i></div>
```

`data-theme` is `light` or `dark`. `data-flavor` is `blood`, `tangerine`, `lemon`, `lime`, `grapefruit` or `pomelo`. Both persist under `nds.theme` and `nds.flavor`. Any element can set its own `data-flavor` and every token below follows it.

## Tokens

A flavor is `--h`, `--h2`, `--c`. The rest derives.

- `--f-50` to `--f-900`: the ramp. 50 is flesh, 400 is the base, 900 is the seed. `--fruit` is 400.
- `--on-fruit`: text on any fruit fill.
- `--chrome`: horizon gradient with a hard line in the middle. Use it as text fill with `.foil-text`.
- `--bg`, `--s1` to `--s3`, `--ink`, `--ink-2`, `--ink-3`, `--line`, `--line-2`: surfaces and text per mode.
- `--glass`, `--glass-2`, `--listbox`: glass fills. The listbox is nearly opaque.
- `--grain`, `--peel`: noise images. Never edit them.
- `--r-xs` to `--r-3xl`, `--r-pill`: 8, 12, 16, 22, 28, 36, 48, 60.
- `--std`, `--emph`, `--spring`, `--spring-soft`: easing. Springs for anything that moves in space.

## Materials

Each material owns both pseudo-elements, so put one material on an element. Set the radius with `--rad`.

- `.gel`: saturated fill, dome gloss, bounce light from below. Primary actions, selected states. One per view.
- `.foil`: brushed metal, a conic gradient centred on `--mx --my`. Set both from the pointer. Premium surfaces.
- `.glass`: blur, tint, grain, gradient rim. Put it over colour, never over flat paper.
- `.zest`: orange peel from lit fractal noise. Large calm surfaces.
- `.lacquer`: deep candy colour with a hard window reflection. Dark focal cards.
- `.print`: paper with two-colour halftone drawn by `art.js` (`data-print="diag|rad|low"`).

## Components

- Buttons: `.btn` with `.gel`, `.foil`, `.lacquer`, `.glass`, `.line`, `.ghost`. Sizes `.sm`, `.lg`, `.icon`.
- Controls: `.chip[aria-pressed]`, `.badge`, `.switch[role=switch]`, `.check[role=checkbox]`, `.slider`, `.seg` with a sliding `.ind`, `.pour`.
- Fields: `.field` with a floating label, `.select` with a `.listbox` of `.opt`.
- Overlays: `dialog.dlg`, one `.tip` node for `[data-tip]`, toasts through `toast()` in `core.js`.
- Art: `[data-citrus]` is a cut citrus in SVG that follows the flavor.

## Type

- Display and titles: Fraunces, `font-variation-settings: 'SOFT' 100, 'WONK' 1, 'opsz' 144`, weight 650 to 800, tracking -0.03em.
- Interface: Poppins 400 to 700. Numbers and tokens: JetBrains Mono.

## Motion

Press squashes to .94 on a spring. A swap of theme or flavor is a View Transition that grows from the pointer. Honour `prefers-reduced-motion`.

## Review

Squint at the page. Is there one gel, one clear surface hierarchy, and grain you can feel but not name? Any shadow, emoji or tagline fails the page.
