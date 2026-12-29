# with-developer.github.io

The [With Developer](https://with-developer.github.io/) site: a home page, and a product, support and privacy page for each app, in English and Korean. Built with [Astro](https://astro.build) into plain HTML and CSS.

```sh
nvm use        # Node 24
npm install
npm run dev    # http://localhost:4321
npm run build  # type check, build into dist/, then check links, search tags and the sitemap
```

A push to `master` builds the site and puts it live (`.github/workflows/deploy.yml`).

## Where things are

- `src/apps/<app>/`: everything about one app. `en.ts` and `ko.ts` hold the text, `privacy.*.md` the privacy policy.
- `src/home.ts`: the text of the home page, and the tools that have a site of their own.
- `src/site.ts`: the name, contact address, search engine ownership tags and shared words.
- `public/`: files served as they are, such as `robots.txt`.

## Add an app

1. Copy `src/apps/micmeter/` to `src/apps/<app>/` and change the text and pictures.
2. Add a 1200×630 PNG per language to `public/assets/img/` for link previews.
3. Add the app to the list in `src/apps/index.ts`, and its card color to `src/pages/[...lang]/index.astro` if it should not be dark.

The home page, the footer, the three pages in both languages, the sitemap, the language links and the structured data follow from that.

Leave out what an app does not have, and the pages leave it out too: `repo` and `build` when its source is not public, `storeUrl` until it is on the App Store (the pages then say that it is coming), `icon`, `iconUrl`, `ogImage` and `settings` until the pictures are ready.

A tool that has a site of its own only needs an entry in `tools` in `src/home.ts`, and its colors and picture in `src/pages/[...lang]/index.astro`.

On the home page the first card is wide and the others go in pairs. One left over at the end is wide too, so check a new card at both widths.

## Korean text

Write sentences in 합니다체, and headings as short phrases. Quote an app’s own words exactly as the app shows them, even when the app uses another tone.

## When an app changes

- Update `en.ts` and `ko.ts` when a release changes what the app does or says.
- Keep `price` equal to the App Store price.
- When the privacy policy changes, also change `effective` at the top of `privacy.en.md` and `privacy.ko.md`.
