# Ambitious & Rubbish

## Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Managing content

All work lives in `src/content/work/` as Markdown files. Each file is one piece, and its **tags** decide where it appears. The site rebuilds the work page, tag pages, and individual piece pages automatically.

### Quick start

```bash
npm install        # first time only
npm run dev        # local preview at http://localhost:4321
npm run build      # production build into dist/
```

### Project layout

```
src/
├── content/work/        ← your work (one .md file per piece)
├── data/disciplines.ts  ← master list of tags
├── layouts/Base.astro   ← header, nav, footer
├── components/WorkCard.astro
├── pages/               ← about, contact, work, tags
└── styles/style.css
public/
├── images/              ← images (served at /images/...)
└── files/               ← PDFs and downloads (served at /files/...)
```

### Add a new piece

1. Create a file in `src/content/work/`. The filename becomes the URL, so `dusk.md` is published at `/work/dusk/`. Use lowercase and hyphens.
2. Add frontmatter, then write the body in Markdown:

```md
---
title: Dusk
date: 2026-08-14
tags: [photography]
description: Shot on 35mm.
cover: /images/photography/dusk.jpg
---

Write about the piece here. Markdown works: **bold**, *italics*, links, lists.

![Alt text describing the image](/images/photography/dusk-02.jpg)
```

3. Put images in `public/images/` and reference them as `/images/...` (without `public`).
4. Run `npm run dev` and check the piece at `/work/<filename>/`.

### Frontmatter fields

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Display name |
| `date` | yes | `YYYY-MM-DD`. Newest appears first |
| `tags` | yes | One or more from the tag list, e.g. `[film, music]` |
| `description` | no | One-line summary shown on cards |
| `cover` | no | Image path, e.g. `/images/film/still.jpg` |
| `embed` | no | Player URL for video or audio (see below) |

If you misspell a tag or omit a required field, the build fails with a message pointing to the file. That's intentional.

### Embedding video and audio

Use the **embed** URL, not the normal page URL:

| Service | Format |
|---|---|
| YouTube | `https://www.youtube.com/embed/VIDEO_ID` |
| Vimeo | `https://player.vimeo.com/video/VIDEO_ID` |
| SoundCloud | `https://w.soundcloud.com/player/?url=` + the encoded track URL |
| Mixcloud | `https://www.mixcloud.com/widget/iframe/?feed=` + the encoded `/user/mix-name/` path |

Each service's "Share → Embed" dialog shows the exact URL inside the `src="..."` attribute.

### Math

Write LaTeX in any piece. Use `$...$` inline and `$$...$$` on their own lines for display equations:

```md
Euler's identity: $e^{i\pi} + 1 = 0$

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$
```

### Update a piece

Edit the file and save. To change the date it sorts by, edit `date`. To change its URL, rename the file (and update any links pointing to the old one).

### Remove a piece

Delete the `.md` file. Delete its images from `public/images/` too if nothing else uses them.

### Add or change a tag (discipline)

Edit `src/data/disciplines.ts`:

```ts
{ slug: 'sculpture', title: 'Sculpture', blurb: 'Three-dimensional work.' },
```

- `slug` is what you write in frontmatter (lowercase, no spaces).
- `title` is what visitors see.
- `blurb` is the line under the heading on the tag page.

The tag then gets its own page at `/tags/<slug>/`. Tags with no pieces don't show a filter chip on the work page until at least one piece uses them. To rename a slug, update it in `disciplines.ts` and in every file that uses it (the build lists the ones you missed). To remove a tag, delete it from the list after removing it from all pieces.

### Edit the site itself

| To change | Edit |
|---|---|
| Name, tagline, email, social links | `src/data/site.ts` |
| Nav links, footer | `src/layouts/Base.astro` |
| Home page | `src/pages/index.astro` (shows the 6 newest pieces automatically) |
| About text | `src/pages/about.astro` |
| Contact text | `src/pages/contact.astro` |
| Logo | `public/images/logo.svg`, referenced in `Base.astro` |
| Favicon | `public/favicon.svg` |
| How a piece looks | `src/pages/work/[...slug].astro` |
| How cards look | `src/components/WorkCard.astro` |

### Publish

Commit and push. If the repo is connected to Cloudflare Pages, Netlify, or GitHub Pages, it builds and deploys automatically. To deploy by hand, run `npm run build` and upload the `dist/` folder.

### Troubleshooting

- **Build fails with a schema error:** read the message. It names the file and field (usually a missing `title`/`date`/`tags` or a misspelled tag).
- **Image doesn't show:** check that it's in `public/images/` and the path starts with `/images/` (no `public`, no `..`).
- **Piece doesn't appear on the work page:** check that the file is in `src/content/work/`, has a valid `.md` extension, and that its date isn't a typo.
- **Embed is blank:** you probably used the normal page URL instead of the embed URL.
- **Math shows raw `$...$`:** make sure `remark-math`, `rehype-katex`, and the KaTeX stylesheet import in `Base.astro` are all in place.