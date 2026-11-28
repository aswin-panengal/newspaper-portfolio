# Newspaper Portfolio

A single-page portfolio styled as a digital broadsheet, built with Next.js, React, TypeScript, and CSS. This edition contains Aswin Panengal’s portfolio. To make it yours, start with [`app/edition.ts`](app/edition.ts) and replace the sample content and images.

## Run it locally

Install Node.js 24, then fork the repo on GitHub. Clone your fork, replacing `YOUR-USERNAME` below with your GitHub username.

```sh
git clone https://github.com/YOUR-USERNAME/newspaper-portfolio.git
cd newspaper-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The development server picks up edits as you save.

## Make your own edition

1. Open [`app/edition.ts`](app/edition.ts). Replace the name, `shortName` (used in the front-page headline and contact section), newspaper title (`paper`), date and location details, email, and social links. Use an IANA time zone such as `America/New_York` for `timeZone`.
2. Rewrite the front-page deck, bio, story headline, quote, experience, education, and skills. Update `seo.description` for search and share previews.
3. Edit the `projects` array. The first entry is featured in the opening animation, the front-page dispatch, and Selected Work. Keep at least one project and give each a unique ID such as `my-project` that differs from a section ID such as `selected-work`. The optional `dispatch` gives the featured project a shorter headline and summary. Otherwise it uses the project's main headline and description. Add `repository` for a GitHub link, `action` for a demo or release, and `paperclip: true` for a decorative paperclip.
4. Put your portrait, project covers, and share image in [`public/images/`](public/images/). In `app/edition.ts`, refer to them as `/images/your-file.webp`. Update the alt text, project captions, and the share image dimensions under `seo.socialImage`. Replace [`app/icon.svg`](app/icon.svg) or change its letter to update the browser tab icon.
5. Preview on a wide and a narrow screen. The opening newspaper and the front page use the same content, so check how your name, newspaper title, and headlines fit in both. The opening cover crops at the fold until it opens.

| Image | Where to edit | Sample size |
| --- | --- | --- |
| Portrait | `portrait.src` | 1100 × 1375 (portrait) |
| Featured project | First project's `image.src` | 1200 × 800 (landscape) |
| Other projects | Each project's `image.src` | 1440 × 640 (wide) |
| Social sharing card | `seo.socialImage.src` | 1200 × 630 |

## Where things live

| File | What it does |
| --- | --- |
| [`app/edition.ts`](app/edition.ts) | Portfolio content for both the printed intro and the live page |
| [`app/page.tsx`](app/page.tsx) | Section layout and shared newspaper labels |
| [`app/globals.css`](app/globals.css) | Paper and ink colors, layouts, responsive rules, and animation styles |
| [`app/_components/edition-intro.tsx`](app/_components/edition-intro.tsx) | Opening animation and its printed front page |
| [`app/_components/editorial-details.tsx`](app/_components/editorial-details.tsx) | Pencil marks, fingerprint, paperclip, and envelope artwork |
| [`app/_components/press.tsx`](app/_components/press.tsx) | Dateline, scroll reveals, and the footer ticker |
| [`app/_components/photo-loupe.tsx`](app/_components/photo-loupe.tsx) | Photo magnifier for mouse and touch |
| [`app/_components/section-link.tsx`](app/_components/section-link.tsx) | Section links that scroll and move keyboard focus |
| [`app/layout.tsx`](app/layout.tsx) | Fonts and metadata for search and social previews |
| [`public/images/`](public/images/) | Photos, textures, and artwork served with the edition |
| [`scripts/add-export-csp.mjs`](scripts/add-export-csp.mjs) | Adds the Content Security Policy to the static export |

Hover over the portrait or featured project with a mouse. On a touch screen, tap either photo to open the loupe, drag to inspect the image, and tap again or tap away to close it.

The paper and ink colors are at the top of `app/globals.css`. Change `--intro-duration` there to adjust the opening animation. The image `intro-newsprint.webp` supplies the paper texture for the opening cover and the site background. Replace `intro-wall-landscape.webp` and `intro-wall-portrait.webp` to customize the opening backdrop.

## Build and deploy

Set `SITE_URL` to the newspaper edition’s public HTTPS origin in your host’s build settings so social crawlers receive an absolute share image URL. For a local production build, set it in `.env.local`. Vercel can also supply the production domain through `VERCEL_PROJECT_PRODUCTION_URL` when system environment variables are enabled.

```dotenv
SITE_URL=https://example.com
```

Run the checks and create the static site.

```sh
npm run lint
npm run typecheck
npm run build
```

On Vercel, point the newspaper edition’s project at this repository. The checked-in `vercel.json` builds and serves `out/` as a static site and applies the HTTP security headers. The build adds a Content Security Policy to each exported HTML document with hashes for its embedded scripts and style blocks. The page keeps its Open Graph and Twitter card tags and uses `noindex, follow` for search crawlers.

To preview the static files locally with Python 3, run `python -m http.server 3111 --directory out` and open [localhost:3111](http://localhost:3111). The Vercel response headers are applied on Vercel.

## Sample assets

The staged portrait is based on Aswin’s profile photo. The portrait and the SmartOps and ResumeLens covers are AI-generated. The Drift 68 title image comes from the [Drift 68 repository](https://github.com/aswin-panengal/drift-68). Use your own photos, project covers, and social card in your published edition. The bundled typefaces come with their license files in [`app/fonts/`](app/fonts/).

## License

You can use the code for free to customize and publish your own portfolio, including sharing its source with the license notice intact. Selling or redistributing the code as a template requires written permission. See the [template license](LICENSE) for the full terms. Sample photos and artwork in `public/images/` are excluded. The bundled fonts are covered by their individual licenses in [`app/fonts/`](app/fonts/).
