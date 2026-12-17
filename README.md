# Asian Colors in the American Crucible — web essay

One HTML page that pulls its content out of folders sorted by media type.

```
index.html                     ← the page: soundtrack bar + where the essay goes
text/colors-essay.md           ← the essay itself (edit this)
reflection.html                ← the Reflection page (same look; button under the byline)
text/colors-reflection.md      ← the reflection text (edit this)
images/                        ← figures 1–5
audio/solid-2.mp3              ← the soundtrack
styling/style.css              ← colours, fonts, spacing
scrolling-mechanics/scroll.js  ← loads the essay, builds figures, fades things in
```

## Editing

- **Text:** edit `text/colors-essay.md`. Blank line = new paragraph, `*italics*`, `**bold**`.
- **Figures:** a line like this in the essay becomes a captioned figure:

  ```
  ![Figure 1. “Milk for Light,” linocut print](images/fig1-milk-for-light.jpg)
  ```

  The text in the brackets is the caption. Readers can click a figure to open it full size.
  Add `"reveal"` after the file name to blur the image until the reader clicks it:

  ```
  ![Figure 1. “Milk for Light,” linocut print](images/fig1-milk-for-light.jpg "reveal")
  ```
  Use `"nozoom"` instead to show a picture plainly (no pop-up, no magnifier).
  Put two image lines directly under each other (no blank line between) to place them side by side.
- **Galleries:** clicking a figure opens it in a pop-up viewer with a magnifying glass.
  To give a figure extra pictures (carvings, sketches) to flip through, list them under
  `GALLERIES` at the top of `scrolling-mechanics/viewer.js`. The first one listed shows first.
- **Footnotes:** put `[^1]` where the number should appear, and a line like
  `[^1]: Source text and link` at the bottom of the essay file. They are numbered
  in order of appearance and listed under "Notes" at the end of the page.
- **Music:** put a file in `audio/` and change `src="audio/solid-2.mp3"` in `index.html`.

## Viewing it on your computer

Double-clicking `index.html` won't load the essay (browsers block that for
local files). Use the "Live Server" extension in VS Code, or any local web server.

## Copyright

© 2026 Guan-Fan Tan. All rights reserved. The linocut prints, linoleum carvings,
sketches, essay text, and the recording “Mood” may not be reproduced without
permission. No license is granted for reuse.

Figure 2 (“Milk for Warmth,” 1941) courtesy of the Library of Congress.
Figure 3 (Albert Bierstadt, “Lander’s Peak”) courtesy of Harvard Art Museums.

## Publishing

Push the folder to GitHub, then turn on **Settings → Pages** — no build step needed.
Vercel also works as a plain static site.
