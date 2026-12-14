# Contributing

The site is plain static HTML: `index.html`, `people.html`, `css/style.css`, `js/`, `assets/`.
No build step — open `index.html` in a browser to preview.

## Adding yourself to the team

Everyone is listed in `js/people.js`.
`index.html` shows the PI and the active members, `people.html` shows the same plus alumni; both read that one list.
Add **your own** entry in a pull request and do not touch anyone else's:

```js
{
  name: 'Your Name',
  status: 'active',
  role: 'PhD Student',
  affiliation: 'Your institution',
  photo: 'https://github.com/YOUR-HANDLE.png?size=160',
  url: 'https://your-page',
},
```

- `status` is `'active'` or `'alumni'` (`'pi'` is the single PI slot).
- `role` is your position, e.g. `PhD Student` or `Postdoc`.
- **No picture?** Replace `photo` with `initials: 'XY'`; the tile then shows a monogram circle.
  A square image in `assets/team/` (about 400 px) works as well.
- `url` is optional and turns your name into a link.
- Tiles appear in list order within each status. Append yours at the end of its block.

**Leaving the group:** set `status` to `'alumni'`, move the entry to the alumni block and adjust `role`, e.g. `PhD Student until 2026`.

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
