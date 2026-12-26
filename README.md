# unkeytemplates.com

The template gallery for [Unkey](https://www.unkey.com): open source apps and APIs you can fork and run on Unkey.

| Template | Framework | Live demo | Repository |
| --- | --- | --- | --- |
| Boards | Next.js | [nextjs.unkeytemplates.com/demo](https://nextjs.unkeytemplates.com/demo) | [unkey-templates/nextjs](https://github.com/unkey-templates/nextjs) |
| Hop | Hyper | [hyper.unkeytemplates.com/demo](https://hyper.unkeytemplates.com/demo) | [unkey-templates/hyper](https://github.com/unkey-templates/hyper) |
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
| `pnpm dev` | Dev server on port 4321 |
| `pnpm typecheck` | Type checks the `.astro` and `.ts` files with `astro check` |
| `pnpm build` | Builds the static site into `dist/` |
| `pnpm preview` | Serves `dist/` on port 4321 |

The site is one static HTML page built with Astro, TypeScript, and Tailwind CSS v4. The build resizes the screenshots and inlines the CSS and the small scripts for the filters, dialogs, and mobile menu. In production, Caddy serves `dist/` with the settings in `Caddyfile`. The site needs no environment variables.

The build also writes `llms.txt` (every template and its deploy steps as Markdown), `robots.txt`, and `sitemap.xml`.

## Add a template

1. Add an entry to `src/data/templates.ts`. The `slug` is both the repository name in `unkey-templates` and the subdomain of the live demo, so the demo, repo, and fork links come from it. Set `demoPath` if the demo does not start at `/`.
2. Save a 16:10 screenshot of the running app as `src/assets/screenshots/<slug>.png`, at 2560x1600 if you can. Other shapes are cropped from the bottom or sides. The build fails if the file is missing.
3. Copy the variables and gateway key policy from the template's README into `setup`, and set `database: true` if it uses Postgres. The deploy steps on the page and in `llms.txt` use them.
4. Add a row to the table above.

A new runtime or category goes in the lists at the top of `src/data/templates.ts`. If the runtime is not a programming language, also add it to `notLanguages` in `src/lib/structured-data.ts`.

## Layout

```text
src/pages/                 the page, 404, llms.txt, robots.txt, sitemap.xml
src/layouts/               document head and page shell
src/components/            header, footer, gallery, card, dialogs, and their scripts
src/data/templates.ts      every template on the page
src/data/deploy-steps.ts   deploy instructions, as Markdown
src/data/site.ts           site URLs, header and footer links
src/assets/screenshots/    one PNG per template
public/                    icons, logos, and the social image
```

Colors, type, and the header and footer follow unkey.com.
