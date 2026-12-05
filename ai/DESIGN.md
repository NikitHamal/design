# NDS agent contract

Paste this whole file into any coding agent before it builds UI. Load `css/tokens.css`, `css/shapes.css`, `css/base.css`, `css/components.css`, `css/forms.css`, `css/overlay.css`, `css/navigation.css`, `css/data.css` and `js/nds.js`. Every value comes from a token. If something is missing, add a role to `tokens.css` first.

## Look

- Calm, tonal, confident. Separation comes from tone, a 1px hairline and shape. Never from shadow.
- Default palette is `oro`: true greys, near-black primary in light, near-white in dark, true black page in dark. `neb` is M3X blue. `ember`, `moss`, `citrus`, `rose`, `teal` are generated from `--h` and `--c`. Set `data-palette` and `data-theme` on `<html>`. Both themes must be complete from day one.
- Colour is a role pair: a fill and its label (`--primary` with `--on-primary`, `--secondary-container` with `--on-secondary-container`). Never invent a hex, never fade a text colour for secondary text. Use `--on-surface-variant`.
- The brand colour lives in the product's own marks. The interface stays out of the way.
- Cards are `--sc-lowest` with a 1px `--outline-variant` hairline. Inset tiles are `--sc-low` with no border. Floating things (menu, dialog, sheet) are `--float` with a 1px `--float-line`.
- Fields are `--field` with ONE 1.5px stroke (`--field-line`). Hover, focus and invalid change only the stroke colour. No floating-label animation.

## Type and icons

- Poppins 400, 500, 600, 700. Headings 600 with -0.02em tracking. Code in JetBrains Mono. One family per screen.
- Use the `t-*` classes (display, headline, title, body, label). Numbers that change use `t-num` (tabular).
- Icons: Material Symbols Rounded through `<span class="ic">name</span>`. Weight 400. Add `fill` for a selected or verified state. No emoji, no second icon set.

## Shape

- Corners are finite: `--r-xs` 4, `sm` 8, `md` 12, `lg` 16, `xl` 20, `2xl` 24, `3xl` 28, `4xl` 32, `5xl` 44. A pill is `--r-pill` (28px), exact up to 56px tall. Never 999px, never 0 on a button.
- Neighbours in a group share one object: outer ends large, inner corners 6px, gap 2px (`.seg`, `.group`, `.list`, `.accordion`).
- Hover morphs rounded to rounded (28 to 20). Press morphs to 16 with `scale(.95)`.
- Expressive silhouettes (`data-shape`: cookie, sunny, flower, clover, burst, pebble, squircle, gem, arch, circle) are clip-paths with equal point counts, so they morph. Avatars take shape and tone from a hash of the name (`data-avatar="Name"`). Never a ring, stroke or border on a picture.

## Motion

- Springs for anything spatial: `--spring-fast` .35s, `--spring` .55s, `--spring-soft` .8s. Colour and opacity .2s ease. Progress `--ease-io`.
- Enter is `.rise` (opacity and 14px lift). Lists stagger at most 40ms, never past 6 items.
- Waiting is the morphing `.loader`, never a spinner ring.
- Honour `prefers-reduced-motion`. `base.css` already does.

## Layout

- 4px grid (`--sp-*`). Gutters 16 phone, 24 from 768. Columns: form 640, detail 760, directory 1040, shell 1280. Section gap 26, card gap 14, field gap 14 to 18.
- Mobile first. Below 600px dialogs become bottom sheets. Touch targets 44px. The same drawing on phone and desktop.
- Density: `data-density="compact"` (default) or `"comfortable"`.

## Components (class API)

- Actions: `.btn` + `filled|tonal|outlined|text|danger|danger-tonal`, sizes `sm|lg`, `.block`, `.loading`, `aria-pressed` toggles. `.ibtn`, `.fab`, `.group`.
- Selection: `.chip` (`.on`, `.solid`), `.seg` (`data-single`), `.switcher` with `.ind`, `.switch`, `.check`, `.radio`, `.opt`, `.slider`.
- Inputs: `.field` > `.label` + `.input|.select|.textarea` + `.error-text`, `.adorn`, `.search`, `.cmd-field`, `.otp`, `.composer`.
- Lists: `.list` > `.row-item`, `.accordion`, `.section-label`.
- Identity: `.avatar`, `.glyph`, `.verified` (icon only, no fill), `.tag`, `.count`, `.badge`, `.kbd`, `.dot`.
- Feedback: `.alert`, `.bar`, `.steps`, `.empty`, `.skeleton`, `.toast` (`NDS.toast`), `[data-tip]`.
- Overlays: `<dialog class="dialog|sheet">` with `data-open` and `data-close`, `.menu[popover]` with `data-menu`.
- Navigation: `.topbar`, `.bottom-nav` + `.nav-item`, `.sidebar`, `.rail`, `.tabs` (search scopes only), `.crumbs`, `.pager`, `.stepper`.
- Data: `.table-wrap` > `.table`, `.stat`, `.delta`, `.bars`, `.code`, `.diff`, `.timeline`.
- Agent UI: `.chat`, `.bubble`, `.reply`, `.think`, `.tool` (`.running`), `.plan`, `.ask`.

## Copy

- Short. Sentence case. Verbs on buttons, nouns on labels. Counts say the unit once ("120 students").
- No taglines, no helper paragraph under a title, no "Welcome to", no exclamation marks, no "Oops". If a screen needs explanatory text to make sense, fix the layout.
- Empty state: one sentence and one action. Errors say what to do.
- No lorem ipsum, no fake testimonials, no fake numbers, no stock avatars.

## Hard bans

- No box-shadow, drop-shadow or text-shadow.
- No emojis in markup, scripts, strings, notifications or commit messages.
- No gradients. No blue or purple wash. No glow behind the hero.
- No "LIVE" badges or pulsing live dots.
- No eyebrow label above a heading. No numbered sections. No italic word in a headline.
- No arrow glyph on every button or link. No slogans of two or three parallel phrases.
- No everything-in-a-card. A border marks a real boundary, not a paragraph.
- No ring or stroke around profile pictures. No fill behind role or verified marks.
- No hover that morphs a rounded control to radius 0.
- No nested scrollers on the same axis. No colour wash behind a whole screen.

## Before you say done

Run `node tools/lint.mjs <paths>`, then check: tokens only, both themes, finite radii, springs plus reduced motion, 44px targets, contrast 4.5:1 for text and 3:1 for icons, copy short, nothing clipped or overlapping at 360px and 1280px. See `ai/RUBRIC.md`.
