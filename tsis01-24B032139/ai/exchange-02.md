---
id: 2
date: 2026-12-01
tool: DeepSeek
model: DeepSeek V3/V4
stage: design
---
## Prompt summary
I asked how to make a Minecraft-style design with CSS, including colors and box-shadow values.

## Exact prompt
How to make a Minecraft style design using CSS? Give me colors and box-shadows.

## Complete response
```css
/* Minecraft Style CSS */

/* Colors:
   Grass Green: #5d9e3b
   Dirt Brown: #7c5237
   Wood Brown: #4a2e1b
   Stone Gray: #888
   Gold/Yellow: #fcd34d
*/

body {
  background-color: #3b3b3b; /* Dark gray stone background */
  font-family: 'Press Start 2P', monospace; /* Pixel font */
  color: #ffffff;
}

/* Minecraft Block Style (used for cards) */
.minecraft-block {
  background-color: #7c5237; /* Wood color */
  border: 4px solid #4a2e1b; /* Thick dark border */
  box-shadow: 6px 6px 0px #1a1a1a; /* Hard shadow for 3D effect */
  border-radius: 0; /* No rounded corners */
  padding: 20px;
}

/* Hover effect */
.minecraft-block:hover {
  transform: translateY(-5px);
  box-shadow: 8px 8px 0px #1a1a1a;
}

/* Buttons */
.minecraft-btn {
  background-color: #5d9e3b;
  border: 3px solid #3e6d27;
  box-shadow: 4px 4px 0px #000;
  color: white;
  padding: 10px 20px;
  text-transform: uppercase;
}

.minecraft-btn:hover {
  background-color: #4a7d2f;
  transform: translate(2px, 2px); /* Looks like it's being pressed */
  box-shadow: 2px 2px 0px #000;
}
```

## Output used
The color palette (Grass Green, Dirt/Wood Brown, Stone Gray, Gold), the hard-shadow (`box-shadow` without blur) style for cards and buttons, `border-radius: 0`, and the hover effects.

## Problems found
- The `Press Start 2P` font is not loaded in the response (no Google Fonts `<link>` or `@import`), so it must be added separately. Without it the page falls back to `monospace`.
- Color contrast: `#fcd34d` text works on a dark background but is hard to read on a white or light one (NFR-02).
- The names Wood Brown and Dirt Brown are mixed up in `.minecraft-block`: the card background is commented as "Wood color", but `#7c5237` is listed above as Dirt Brown.
- No `transition`, so the hover effect jumps instead of animating.
- The answer covers only basic styles: no background texture image for `body` and no responsive rules.

## Changes made
(Fill in yourself: what exactly you changed, e.g. added the font, added `transition`, adapted the colors to my site.)

## Verification sources
(Fill in yourself: the tools you actually used, e.g. W3C CSS Validator, Lighthouse, WAVE contrast check.)
