# Contributing

The site is plain static HTML: `index.html`, `css/style.css`, `js/main.js`, `assets/`.
No build step — open `index.html` in a browser to preview.

## Adding yourself to the team section

Add **your own** tile in a pull request. Edit only your block; do not touch
anyone else's.

1. Find `<section id="team">` in `index.html`.
2. Pick the group you belong to:
   - **Members** — based at the Department of Statistics, LMU Munich.
   - **Associated researchers** — based at a partner institution.
3. Inside that group's `<div class="person-grid">`, replacing the
   `<!-- Kacheln hier einfuegen -->` comment, add:

```html
<div class="person">
  <img class="avatar" src="https://github.com/YOUR-HANDLE.png?size=120" alt="">
  <div>
    <h4>Your Name</h4>
    <div class="affil">Your role, your institution</div>
    <p>One or two sentences on what you work on.</p>
    <a class="out" href="https://your-page" target="_blank">Link text
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
  </div>
</div>
```

Notes:

- **No picture?** Replace the `<img class="avatar" …>` line with
  `<span class="monogram">XY</span>`, your initials. The tile then shows a
  monogram circle and looks complete either way — no empty frame.
- **The link is optional.** Drop the whole `<a class="out">…</a>` element if you
  do not want to link anywhere. One link per tile; if you want several, link to
  the page that lists them.
- The avatar is pulled live from GitHub (`github.com/<handle>.png`). Nothing is
  committed to `assets/` for it.
- Keep `alt=""` on the avatar: the name is right next to it, so a screen reader
  repeating it adds nothing.
- Tiles appear in source order within a group. Append yours at the end.

A group heading hides itself while its grid has no tile
(`.role-group:not(:has(.person))` in `css/style.css`), so you never have to add
or remove headings.

## Alumni

Kept as one line of prose at the end of the team section, without pictures — see
the commented-out block in `index.html`. Name, degree and year, and where
someone went.

## Adding a news item

An entry is an `<article class="news-item">` in `<section id="news">` with
`data-date` (ISO) and optionally `data-pinned="true"`. `js/main.js` reorders on
load: pinned first, then by date descending. Without JavaScript the source order
applies, so insert your entry in the right place to begin with. A template sits
as a comment in `index.html`.

Images are optional and come in two shapes: `.news-thumb` for a narrow column
beside the text (portrait, e.g. a book cover) and `.news-figure` for the full
card width (landscape, e.g. a diagram).

## Before opening the pull request

- Open `index.html` in a browser and look at the section you changed.
- Check it at phone width (devtools, ~390 px): nothing should overflow
  horizontally.
- Keep commits and pull request text in English.
