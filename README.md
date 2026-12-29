# Rudraksh Kumar • Portfolio

A responsive, statically exported Next.js portfolio built with the App Router, React and TypeScript. All screenshots, walkthroughs, illustrations, typefaces and the résumé are served locally. No API keys or environment variables are needed.

## Run locally

Use Node.js 22 or 24 with npm. From this directory, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` to create the production site in `out/`. Use `npm start` to serve that directory locally with the serve utility. Run `npm run lint` to check the source.

## Replace the old portfolio

This is a complete replacement project. Try it in its own directory first.

When integrating into the old Git repository, create a branch, keep the repository’s Git metadata, and replace the previous source and public folders with the versions here. Use the included package files and configuration. Remove the previous Tailwind PostCSS configuration (`postcss.config.mjs`) since this version uses plain CSS. Keeping obsolete source files may trigger imports of packages that are no longer used. Run a clean install and build before merging.

For an existing Vercel project, use the Next.js framework preset with the build command `npm run build` and the default output setting. For a static host, serve the contents of `out/` at the domain root.

## Edit the content

- `src/data/portfolio.ts` contains contact links, project descriptions, screen lists, engineering notes and technology names.
- `src/app/page.tsx` contains the introduction and contact message.
- `src/components/Tech.tsx` maps technology names to icon components and colors. Change the skill filters in `src/components/Skills.tsx`.
- `src/components/Achievements.tsx` contains coding statistics, competitions and professional development.
- `src/app/projects/[slug]/page.tsx` builds one static page per project. `src/components/Gallery.tsx` handles slide navigation and full-screen zoom.
- `public/screens/<slug>/` holds each project’s screenshots. Use a WebP filename without its extension in the screen list. A video entry uses the image as its poster and takes a separate MP4 filename.
- Each gallery opens on a screenshot. **Watch tour** plays the first video in the screen list. The Nexus and PahariKnits tours use animated app screenshots. To substitute a screen recording, replace the corresponding `tour.mp4` and update its description in `src/data/portfolio.ts`.
- `src/app/globals.css` and `src/app/portfolio.css` control the layout, motion preferences, responsive breakpoints and color palette.
- `public/` contains the WebP illustrations and résumé. The PDF includes the original phone number and education information. Both problem counts were updated to 100+.

Before publishing changes, check that live links open, the PDF downloads, the menu, filters and galleries work with a keyboard, and the mobile layout fits without horizontal scrolling.
