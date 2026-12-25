# unkeytemplates.com

The template gallery for [Unkey](https://www.unkey.com): open source apps and APIs you can fork and run on Unkey Compute.

| Template | Framework | Live demo | Repository |
| --- | --- | --- | --- |
| Boards | Next.js | [nextjs.unkeytemplates.com](https://nextjs.unkeytemplates.com) | [unkey-templates/nextjs](https://github.com/unkey-templates/nextjs) |
| Hop | Hyper | [hyper.unkeytemplates.com](https://hyper.unkeytemplates.com) | [unkey-templates/hyper](https://github.com/unkey-templates/hyper) |
| Statusboard | Django | [django.unkeytemplates.com](https://django.unkeytemplates.com) | [unkey-templates/django](https://github.com/unkey-templates/django) |
| Pixelbox | Dockerfile | [dockerfile.unkeytemplates.com](https://dockerfile.unkeytemplates.com) | [unkey-templates/dockerfile](https://github.com/unkey-templates/dockerfile) |
| Short Links & Click Analytics API | Hono | [hono.unkeytemplates.com](https://hono.unkeytemplates.com) | [unkey-templates/hono](https://github.com/unkey-templates/hono) |
| Projects & Tasks API | Express | [express.unkeytemplates.com](https://express.unkeytemplates.com) | [unkey-templates/express](https://github.com/unkey-templates/express) |
| Bookmarks & Collections API | FastAPI | [fastapi.unkeytemplates.com](https://fastapi.unkeytemplates.com) | [unkey-templates/fastapi](https://github.com/unkey-templates/fastapi) |

## Develop

You need Node.js 24 and pnpm 11.

```bash
pnpm install
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm dev` | Dev server on port 3000 |
| `pnpm typecheck` | Generates route types, then runs `tsc --noEmit` |
| `pnpm build` | Production build |
| `pnpm start` | Serves the production build |

The site is a static Next.js page (App Router, TypeScript, Tailwind CSS v4). It needs no environment variables.

## Add a template

1. Add an entry to `src/data/templates.ts`. The `slug` is both the repository name in `unkey-templates` and the subdomain of the live demo, so the demo, repo, and fork links come from it.
2. Save a real screenshot of the running app as `public/screenshots/<slug>.png` and set its width and height in the entry.
3. Copy the variables and the migration command from the template's README into `setup`. The deploy steps on the page use them.
4. Update the count in the intro in `src/app/page.tsx` and the table above.

A new runtime or category goes in the lists at the top of `src/data/templates.ts`.

## Layout

```text
src/app/                 page, metadata, social image, robots, sitemap
src/components/          header, footer, gallery, card, dialog, deploy steps
src/data/templates.ts    every template on the page
src/data/site.ts         header and footer links
public/screenshots/      one PNG per template
```

Colors, type, and the header and footer follow unkey.com.
