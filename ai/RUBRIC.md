# Review rubric

Modeled on the public Contra Labs Frontier Design rubric: 35 aspects in three areas (structure, visual craft, content and use) plus a list of patterns that make a page look machine-made. Score each line pass or fail. A page ships when none fail.

## Structure

- One focal point per screen. Importance maps to size and weight.
- The primary action is the most prominent control. Nothing competes with it.
- One grid. Alignment holds across sections. Spacing comes only from `--sp-*`.
- Density suits the task. Whitespace is a decision, not a leftover.
- Section order tells one story. Related things are close, unrelated things are apart.
- Grouping uses proximity first, then tone, then a hairline. Not a box around everything.

## Visual craft

- One type family, a real scale, no more than three weights on a screen.
- Palette is one palette. Colour carries meaning, not decoration.
- Components look like one system. Variety comes from content, not from restyling.
- No shadows, gradients, glows or texture used as decoration.
- Nothing overlaps, clips or crops by accident. Wordmarks are whole. Test 360px and 1280px.
- Imagery is relevant and finished. Icons are recognisable and from one set.
- Charts and tables are legible, aligned and labelled once.

## Content and use

- Copy is correct, short and specific. It says how the product works, not only the benefit.
- No invented proof: no fake logos, quotes or statistics.
- Expected controls are present where users look for them. States are visible: hover, focus, pressed, disabled, loading, error, empty.
- Text contrast 4.5:1, icons 3:1, text at least 12px, touch targets 44px.

## Patterns that read as machine-made

Each is banned. The reason is that designers call them out and they appear far more on generated pages than on human ones.

| Pattern | Do instead |
| --- | --- |
| Tiny spaced uppercase label above every heading | Delete it. The heading already says it. |
| One italic word in the headline | Set the headline in one style. |
| Numbered sections 01, 02, 03 | No index. |
| Everything inside a bordered card | Let content sit on the page. Box only what is a unit. |
| Arrow on every button and link | Arrows only where direction matters. |
| Blurred glow behind the top of the page | Flat page colour. |
| Two or three short parallel phrases as a headline | One plain sentence. |
| Body copy that stops at the benefit | Say what it does and how. |
| Generic badge row and stat strip with invented numbers | Real content or nothing. |

## Gestalt checks

- Proximity: the gap between a label and its field is smaller than the gap to the next field.
- Similarity: things that act alike look alike. A destructive action never looks like a routine one.
- Common region: a hairline or tone change marks a real boundary.
- Figure and ground: price, cost and warnings are not smaller or fainter than the action that triggers them.
