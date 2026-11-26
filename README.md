# Aswin Panengal · Portfolio Edition

A single-page portfolio set as a digital broadsheet. The staged front-page portrait and the SmartOps and ResumeLens covers are AI-generated. The portrait uses Aswin's existing profile photo as a reference, and the Drift 68 title image comes from its [public repository](https://github.com/aswin-panengal/drift-68).

## Local development

Use Node.js 24 and run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck`, and `npm run build` to verify the project.

The production build exports static files to `out/`. To preview that export locally, run `python -m http.server 3111 --directory out` and open http://localhost:3111. Set `SITE_URL` to the public origin before building for a deployment so social previews use an absolute image URL.

## Editing the edition

Update personal details, project entries, and links in `app/edition.ts`. Images are in `public/images/`, and the locally hosted typefaces and their licenses are in `app/fonts/`. The dateline follows the current date in Kerala. The running press has a pause control and displays as static text when reduced motion is enabled.
