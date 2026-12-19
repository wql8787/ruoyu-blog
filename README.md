# ruoyu-blog (`blog.doki.top`)

Astro + MDX + Tailwind CSS v4 editorial blog for the **doki.top Constellation Universe** («樱窗纸感阅读 / Editorial Sakura Glass»).

## Writing & Managing Articles

All articles live in `src/content/blog/` as `.mdx` or `.md` files. The four starter articles can be freely edited, replaced, or deleted.

Available custom MDX components:
- `<Callout type="clinical" | "note" | "tip" title="...">...</Callout>`
- `<ColorPalette title="..." colors={[{ hex: '#6BA7D6', name: '晴空蓝' }]} />`
- `<PortalLink target="lab-ecg" | "lab-tools" | "gallery-acg" | "gallery-footprints" | "portal" />`

## Static Data Endpoints

- `/posts.json` — lightweight JSON index consumed by `doki.top` (`Access-Control-Allow-Origin: *` configured via `public/_headers`)
- `/rss.xml` — RSS 2.0 feed
- `/sitemap-index.xml` — XML sitemap

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

Cloudflare Pages build settings:
- Build command: `npm run build`
- Build output directory: `dist`

> Legacy single-file site («命运星盘») is preserved intact on the `legacy-backup` git branch.
