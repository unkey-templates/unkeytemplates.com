export const CATEGORIES = ['Web Apps', 'REST APIs'] as const;
export const RUNTIMES = ['TypeScript', 'Python', 'Bun', 'Dockerfile'] as const;

export type Category = (typeof CATEGORIES)[number];
export type Runtime = (typeof RUNTIMES)[number];

/** What a fork needs before its first healthy deployment. Taken from each repo's README. */
export interface TemplateSetup {
  /** Set by hand in the app's environment variables. */
  variables: string[];
  /** Run from your machine, because deployment credentials cannot change the schema. */
  migrateCommand?: string;
}

interface TemplateDefinition {
  /** Subdomain on unkeytemplates.com and repository name in the unkey-templates org. */
  slug: string;
  name: string;
  framework: string;
  summary: string;
  categoryLabel: string;
  /** Filters this template appears under. */
  categories: Category[];
  runtimes: Runtime[];
  stack: string[];
  deployPath: string;
  buildSetting: string;
  setup: TemplateSetup;
  guideUrl?: string;
  screenshot: { width: number; height: number; alt: string };
}

export interface Template extends Omit<TemplateDefinition, 'screenshot'> {
  demoHost: string;
  demoUrl: string;
  repoUrl: string;
  forkUrl: string;
  screenshot: { src: string; width: number; height: number; alt: string };
}

const AUTOMATIC_BUILD = 'Keep the build on Automatic. There is no Dockerfile to configure.';

const definitions: TemplateDefinition[] = [
  {
    slug: 'nextjs',
    name: 'Boards',
    framework: 'Next.js',
    summary:
      'Team project and issue tracker with email/password auth, workspaces, role-based invites, and a Kanban board.',
    categoryLabel: 'Web App',
    categories: ['Web Apps'],
    runtimes: ['TypeScript'],
    stack: ['Next.js', 'TypeScript', 'Drizzle', 'Postgres'],
    deployPath:
      'Automatic Node build (no Dockerfile). Runs npm run build and npm start on Unkey Compute with Postgres.',
    buildSetting: AUTOMATIC_BUILD,
    setup: {
      variables: ['BETTER_AUTH_SECRET', 'BETTER_AUTH_URL'],
      migrateCommand: 'npm run db:migrate',
    },
    screenshot: {
      width: 2560,
      height: 1600,
      alt: 'Boards showing a Kanban board with backlog, in progress, in review, and done columns',
    },
  },
  {
    slug: 'hyper',
    name: 'Hop',
    framework: 'Hyper',
    summary:
      'Team link shortener with click totals, link trends, a zero-JS dashboard, OpenAPI 3.1 at /v1, and Unkey gateway key verification.',
    categoryLabel: 'Web App',
    categories: ['Web Apps'],
    runtimes: ['Bun', 'TypeScript'],
    stack: ['Hyper', 'Bun', 'Preact', 'Drizzle', 'Postgres'],
    deployPath:
      'Automatic Bun build via Railpack (no Dockerfile). Connects to Unkey Compute with Postgres and gateway key auth.',
    buildSetting: AUTOMATIC_BUILD,
    setup: {
      variables: ['SESSION_SECRET'],
      migrateCommand: 'bun run db:migrate',
    },
    guideUrl: 'https://www.unkey.com/docs/compute/guides/hyper',
    screenshot: {
      width: 2400,
      height: 1920,
      alt: 'Hop dashboard with click totals, a new link form, and a list of links with trends',
    },
  },
  {
    slug: 'django',
    name: 'Statusboard',
    framework: 'Django',
    summary:
      'Public status page and incident tracker with service cards, incident timelines, Atom feed at /feed.xml, Django Admin, and an OpenAPI 3.1 API at /v1/.',
    categoryLabel: 'Web App',
    categories: ['Web Apps'],
    runtimes: ['Python'],
    stack: ['Django 5', 'Python 3.13', 'Postgres', 'WhiteNoise'],
    deployPath:
      'Automatic Python build (no Dockerfile). Zero JS build step; serves static assets with WhiteNoise on Unkey Compute with Postgres.',
    buildSetting: AUTOMATIC_BUILD,
    setup: {
      variables: ['SECRET_KEY', 'ALLOWED_HOSTS', 'CSRF_TRUSTED_ORIGINS'],
      migrateCommand: 'uv run python manage.py migrate --noinput',
    },
    screenshot: {
      width: 1280,
      height: 800,
      alt: 'Statusboard public status page with an All Systems Operational banner',
    },
  },
  {
    slug: 'dockerfile',
    name: 'Pixelbox',
    framework: 'Dockerfile',
    summary:
      'Image inspection, format conversion (PNG, JPEG, WebP), resizing, and QR code generation with an interactive web playground and JSON API.',
    categoryLabel: 'Web App & API',
    categories: ['Web Apps', 'REST APIs'],
    runtimes: ['Dockerfile'],
    stack: ['Dockerfile', 'Go', 'libwebp', 'OpenAPI'],
    deployPath:
      'Custom Dockerfile build. Fork the repo, connect it in app.unkey.com, and set the Dockerfile path to Dockerfile.',
    buildSetting:
      'Under App settings, Build, set the Dockerfile path to Dockerfile for production and preview.',
    setup: { variables: [] },
    screenshot: {
      width: 1280,
      height: 1717,
      alt: 'Pixelbox playground with image inspect, convert, and QR code panels',
    },
  },
  {
    slug: 'hono',
    name: 'Short Links & Click Analytics API',
    framework: 'Hono',
    summary:
      'Fork-ready Hono REST API for short links and click analytics with Zod schemas generating OpenAPI 3.1, Scalar docs at /docs, pino JSON logs, and RFC 9457 errors.',
    categoryLabel: 'REST API',
    categories: ['REST APIs'],
    runtimes: ['TypeScript'],
    stack: ['Hono', 'TypeScript', 'Drizzle', 'Zod', 'Postgres'],
    deployPath:
      'Automatic Node build via Railpack (no Dockerfile). Runs npm run build and npm start on Unkey Compute with Postgres.',
    buildSetting: AUTOMATIC_BUILD,
    setup: { variables: [], migrateCommand: 'npm run db:migrate' },
    screenshot: {
      width: 1280,
      height: 800,
      alt: 'Scalar API reference for the Short Links and Click Analytics API',
    },
  },
  {
    slug: 'express',
    name: 'Projects & Tasks API',
    framework: 'Express',
    summary:
      'Express 5 and TypeScript REST API for projects, tasks, labels, and comments with Postgres and interactive OpenAPI documentation.',
    categoryLabel: 'REST API',
    categories: ['REST APIs'],
    runtimes: ['TypeScript'],
    stack: ['Express 5', 'TypeScript', 'Postgres', 'OpenAPI'],
    deployPath:
      'Automatic Node build (no Dockerfile). Runs npm run build and npm start on Unkey Compute with Postgres.',
    buildSetting: AUTOMATIC_BUILD,
    setup: { variables: [], migrateCommand: 'npm run db:migrate' },
    screenshot: {
      width: 2880,
      height: 1800,
      alt: 'Scalar API reference for the Projects and Tasks API',
    },
  },
  {
    slug: 'fastapi',
    name: 'Bookmarks & Collections API',
    framework: 'FastAPI',
    summary:
      'Python REST API for saving links into user collections with Swagger UI and ReDoc interactive documentation.',
    categoryLabel: 'REST API',
    categories: ['REST APIs'],
    runtimes: ['Python'],
    stack: ['FastAPI', 'Python', 'uv', 'Postgres', 'OpenAPI'],
    deployPath:
      'Automatic Python build via Railpack (no Dockerfile). Installs locked uv dependencies and runs uvicorn on Unkey Compute.',
    buildSetting: AUTOMATIC_BUILD,
    setup: { variables: ['JWT_SECRET'], migrateCommand: 'uv run alembic upgrade head' },
    screenshot: {
      width: 1440,
      height: 1680,
      alt: 'Swagger UI for the Bookmarks and Collections API',
    },
  },
];

export const templates: Template[] = definitions.map((definition) => {
  const demoHost = `${definition.slug}.unkeytemplates.com`;
  const repoUrl = `https://github.com/unkey-templates/${definition.slug}`;

  return {
    ...definition,
    demoHost,
    demoUrl: `https://${demoHost}`,
    repoUrl,
    forkUrl: `${repoUrl}/fork`,
    screenshot: { ...definition.screenshot, src: `/screenshots/${definition.slug}.png` },
  };
});
