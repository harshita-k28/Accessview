ACCESSVIEW
Inclusive Adaptive Reading and Contrast Studio

A front-end accessibility project that lets every reader reshape a long-form
article to fit their own eyes and brain: text size, line spacing, letter
spacing, line length, typeface and color theme. It is built entirely with
semantic HTML5 and modern vanilla CSS, plus a small, commented JavaScript
file. All four color themes meet WCAG AAA contrast, and the page reflows
without horizontal scrolling at 200 and 400 percent zoom.

Run it: download or clone the repository and open index.html in any modern
browser. There is nothing to install, no build step and no external request.


THE PROBLEM

At least 2.2 billion people live with a vision impairment (World Health
Organization). Millions more read with dyslexia, light sensitivity or a
color-vision deficiency. Most websites still offer them one fixed layout:
text that breaks when enlarged, contrast that is only just legal, and
meaning carried by color alone.

AccessView shows the opposite approach. Instead of asking the reader to adapt
to the page, the page adapts to the reader, and every adaptation is backed by
a specific WCAG success criterion or published reading research.


WHAT A READER CAN DO

Text size: 100, 125, 150, 175 or 200 percent, without overlap or sideways
scrolling.

Line height: Standard 1.5, Relaxed 1.8 or Wide 2.1.

Letter and word spacing: Normal, or Increased, using the exact values of
WCAG 1.4.12 (letter 0.12em, word 0.16em, paragraph 2em).

Line length: Narrow 55, Optimal 65 or Wide 75 characters per line.

Reading font: a clean system sans-serif, or a high-legibility stack with
wide letterforms and unambiguous I, l, 1, b and d.

Color theme: Daylight, Cream Paper (low glare), Dark (no halation) or
Yellow on Black (severe low vision).

Reset: one button restores every default and announces it to screen readers.

Choices are remembered between visits. With no saved choice, the page follows
the operating system's light or dark mode.


ENGINEERING HIGHLIGHTS

One attribute, whole-page update. JavaScript never touches styles. It writes
a single data attribute on the html element (for example data-theme="dark"),
and CSS custom properties cascade the change to every component at once. The
design system stays in CSS, where it belongs, and the script stays tiny and
easy to test.

Two-tier design tokens. Raw palette colors (such as the dark theme's
background) are defined once. Semantic tokens (background, text, link, focus,
border) point at them. A new theme is one short block of CSS, and no
component needs to change.

Zoom-aware layout. CSS Grid builds the page shell with named template areas,
and Flexbox handles the one-dimensional rows inside it. The breakpoint is set
in em rather than pixels, so 200 percent browser zoom automatically triggers
the single-column layout. That is how the page avoids horizontal scrolling
without any special zoom code.

Content-aware components. The article is a CSS container. The comparison
table uses a container query, so it turns into stacked cards whenever the
article becomes narrow. That happens on a phone, and also on a wide monitor
when a reader chooses 200 percent text. A viewport-only media query would
miss the second case.

Accessible table in every layout. When CSS changes a table's display mode,
some browsers stop reporting it as a table to screen readers. Explicit ARIA
table roles keep the row and column headers announced in both the table view
and the card view.

Progressive enhancement. With JavaScript disabled, the page is still complete
and AAA compliant, still follows system dark mode, and hides controls that
could not work, explaining browser zoom instead.

Respects operating-system preferences. The page honors prefers-color-scheme,
prefers-contrast (heavier borders and focus rings), prefers-reduced-motion
and forced-colors (Windows High Contrast).

No flash of the wrong theme. The saved theme is applied in the document head,
before the first paint.


ACCESSIBILITY STANDARDS MET

    Requirement                                      WCAG     Level
    Text contrast of 7:1 or more in every theme      1.4.6    AAA
    Line length capped, left aligned, not justified  1.4.8    AAA
    Option buttons at least 44 by 44 pixels          2.5.5    AAA
    Color never the only signal                      1.4.1    A
    Landmarks, headings, labelled form groups        1.3.1    A
    Skip link past repeated content                  2.4.1    A
    Text resizable to 200 percent without loss       1.4.4    AA
    Reflow at 320 CSS pixels (400 percent zoom)      1.4.10   AA
    Borders and focus rings at 3:1 or more           1.4.11   AA
    Survives WCAG text-spacing overrides             1.4.12   AA
    Always-visible keyboard focus                    2.4.7    AA
    Status messages announced without focus change   4.1.3    AA


VERIFIED CONTRAST

Every foreground and background pair was calculated with the WCAG 2.x
relative-luminance formula, against both the page background and the panel
background. The figures below are the lower of the two.

    Theme             Body text  Secondary  Links    Focus ring  Borders
    Daylight          15.68:1    10.09:1     9.05:1   9.05:1     7.61:1
    Cream Paper       11.64:1     8.70:1     9.16:1   9.16:1     5.07:1
    Dark              12.90:1     9.60:1    10.38:1  11.61:1     5.42:1
    Yellow on Black   15.34:1    15.34:1    12.79:1  12.79:1    15.34:1

AAA requires 7:1 for text and WCAG 1.4.11 requires 3:1 for borders and focus
indicators. Every pair passes. The Dark theme deliberately avoids pure white
on pure black, which causes halation (glowing letter edges) for readers with
astigmatism, yet still exceeds 14:1 against its background.


DESIGNED FOR COLOR-VISION DIFFERENCES

No state or meaning depends on color alone. Each one carries at least one
shape or text cue:

    Links             permanent underline, thicker on hover and focus
    Selected option   filled radio dot, heavier border, bold text, check mark
    Callouts          icon, written label, unique border style
    Status messages   symbol, word, unique border style (solid, dashed, double)

The whole interface stays fully understandable in grayscale.


HOW IT WAS TESTED

Layout: rendered in headless Chrome at 1280, 640 (equivalent to 200 percent
zoom), 390 and 320 CSS pixels wide, in every theme and at the most extreme
setting combination. Document width was measured against viewport width to
confirm there is no horizontal overflow.

Behavior: scripted clicks confirmed that choices apply, persist in
localStorage and clear on reset, and that the reset message reaches the live
region.

No JavaScript: confirmed that the page renders fully and that the controls
are replaced by guidance.

Contrast: every pair computed with the WCAG formula. Results are in the
table above.

Suggested manual checks for reviewers: press Tab once on page load to reveal
the skip link. Browser zoom to 200 percent switches the layout to a single
column. In NVDA, press D to step through the landmarks, and press Insert and
F7 to list them.


PROJECT STRUCTURE

    index.html            Semantic page: landmarks, controls, article
    css/tokens.css        Design tokens: palettes, themes, reading settings
    css/base.css          Typography, links, focus, skip link
    css/layout.css        Grid page shell, Flexbox rows, article container
    css/components.css    Controls, callouts, quotes, responsive table
    js/preferences.js     Control wiring and saved preferences

Stylesheets are separated by responsibility (values, text, placement, widgets)
and loaded in that order, so each file can be understood on its own.


TECHNOLOGY

HTML5 semantic elements and native form controls. CSS custom properties, CSS
Grid, Flexbox, container queries, the :has() selector, clamp() and min(), and
user-preference media queries. Vanilla JavaScript with localStorage. No
frameworks, libraries, web fonts or build tools.

Supported in current Chrome, Edge, Firefox and Safari. Older browsers fall
back gracefully: the table stays a table, and the radio dot still marks the
selected option.


POSSIBLE NEXT STEPS

A collapsible preferences panel on small screens, so the article appears
sooner. A focus or reading-ruler mode that highlights the current line. An
automated accessibility check (axe-core) and contrast test in continuous
integration.


AUTHOR

harshita-k28
https://github.com/harshita-k28
