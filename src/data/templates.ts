export const CATEGORIES = ['Web Apps', 'REST APIs'] as const;
export const RUNTIMES = ['TypeScript', 'Python', 'Bun', 'Dockerfile'] as const;

export type Category = (typeof CATEGORIES)[number];
export type Runtime = (typeof RUNTIMES)[number];

interface EnvironmentVariable {
  name: string;
  /** What to set it to, as a short phrase. */
  value: string;
}

/** What a fork needs before it is ready to use. Taken from each repo's README. */
export interface TemplateSetup {
  /** Set by hand in the app's environment variables. */
  variables: EnvironmentVariable[];
  database?: {
    /** Creates the tables. */
    migrateCommand: string;
    /** An app variable the command needs besides DATABASE_URL. */
    alsoNeeds?: string;
  };
  /** The Key Auth policy that goes on the Unkey gateway. */
  keyAuth?: {
    /** Completes "Add a Key Auth policy for ...". */
    routes: string;
    permissions: string[];
  };
  /** Only for the template that builds from its own Dockerfile. */
  dockerfilePath?: string;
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
  database: string;
  /** Where the live demo starts, when that is not the root of the site. */
  demoPath?: string;
  /** The app serves an interactive API reference at /docs. */
  hasApiDocs: boolean;
  setup: TemplateSetup;
  guideUrl?: string;
  screenshotAlt: string;
}

export interface Template extends TemplateDefinition {
  demoHost: string;
  demoUrl: string;
  apiDocsUrl?: string;
  repoUrl: string;
  forkUrl: string;
  screenshotSrc: string;
}

const definitions: TemplateDefinition[] = [
  {
    slug: 'nextjs',
    name: 'Boards',
    framework: 'Next.js',
    summary:
      'Project and issue tracker for teams, with a Kanban board, comments, workspaces, email sign-in, and role-based invites.',
    categoryLabel: 'Web App',
    categories: ['Web Apps'],
    runtimes: ['TypeScript'],
    stack: ['Next.js', 'TypeScript', 'Better Auth', 'Drizzle'],
    database: 'Postgres',
    demoPath: '/demo',
    hasApiDocs: false,
    setup: {
      variables: [
        { name: 'BETTER_AUTH_SECRET', value: 'a random string of at least 32 characters' },
        { name: 'BETTER_AUTH_URL', value: "your app's public URL, including https://" },
      ],
      database: { migrateCommand: 'npm run db:migrate' },
    },
    screenshotAlt: 'Boards, a project and issue tracker for teams',
  },
  {
    slug: 'hyper',
    name: 'Hop',
    framework: 'Hyper',
    summary:
      'Link shortener for teams, with custom slugs, QR codes, click stats by day, referrer, and device, and an API for creating links.',
    categoryLabel: 'Web App',
    categories: ['Web Apps'],
    runtimes: ['Bun', 'TypeScript'],
    stack: ['Hyper', 'Bun', 'Preact', 'Drizzle'],
    database: 'Postgres',
    demoPath: '/demo',
    hasApiDocs: true,
    setup: {
      variables: [{ name: 'SESSION_SECRET', value: 'a random string of at least 32 characters' }],
      database: { migrateCommand: 'bun run db:migrate' },
      keyAuth: { routes: '/v1/', permissions: ['links.read', 'links.write'] },
    },
    guideUrl: 'https://www.unkey.com/docs/compute/guides/hyper',
    screenshotAlt: 'Hop, a link shortener with click stats',
  },
  {
    slug: 'django',
    name: 'Statusboard',
    framework: 'Django',
    summary:
      'Public status page with service health, incident timelines, and an Atom feed. Your team manages it from Django Admin or the API.',
    categoryLabel: 'Web App',
    categories: ['Web Apps'],
    runtimes: ['Python'],
    stack: ['Django 5', 'Python', 'Django REST Framework'],
    database: 'Postgres',
    hasApiDocs: true,
    setup: {
      variables: [
        { name: 'SECRET_KEY', value: 'a long random string' },
        { name: 'ALLOWED_HOSTS', value: "your app's domain" },
        { name: 'CSRF_TRUSTED_ORIGINS', value: "your app's public URL, including https://" },
      ],
      database: { migrateCommand: 'uv run python manage.py migrate' },
      keyAuth: {
        routes: 'POST, PATCH, and DELETE requests under /v1/',
        permissions: ['status.write'],
      },
    },
    screenshotAlt: 'Statusboard, a public status page and incident tracker',
  },
  {
    slug: 'dockerfile',
    name: 'Pixelbox',
    framework: 'Dockerfile',
    summary:
      'Image toolkit for inspecting, resizing, and converting PNG, JPEG, and WebP files and making QR codes, in the browser or over an API.',
    categoryLabel: 'Web App & API',
    categories: ['Web Apps', 'REST APIs'],
    runtimes: ['Dockerfile'],
    stack: ['Go', 'libwebp', 'OpenAPI', 'Dockerfile'],
    database: 'None needed',
    hasApiDocs: true,
    setup: {
      variables: [],
      dockerfilePath: 'Dockerfile',
      keyAuth: { routes: '/v1/', permissions: [] },
    },
    screenshotAlt: 'Pixelbox, an image toolkit and QR code generator',
  },
  {
    slug: 'hono',
    name: 'Short Links & Click Analytics API',
    framework: 'Hono',
    summary:
      'REST API for creating short links, redirecting visitors, and reporting on clicks, with a typed OpenAPI 3.1 reference.',
    categoryLabel: 'REST API',
    categories: ['REST APIs'],
    runtimes: ['TypeScript'],
    stack: ['Hono', 'TypeScript', 'Drizzle', 'Zod'],
    database: 'Postgres',
    hasApiDocs: true,
    setup: {
      variables: [],
      database: { migrateCommand: 'npm run db:migrate' },
      keyAuth: { routes: '/v1/', permissions: ['links.read', 'links.write'] },
    },
    screenshotAlt: 'Short Links & Click Analytics API',
  },
  {
    slug: 'express',
    name: 'Projects & Tasks API',
    framework: 'Express',
    summary:
      'REST API for a project management backend, with projects, tasks, labels, and comments, and an interactive OpenAPI reference.',
    categoryLabel: 'REST API',
    categories: ['REST APIs'],
    runtimes: ['TypeScript'],
    stack: ['Express 5', 'TypeScript', 'Drizzle', 'Zod'],
    database: 'Postgres',
    hasApiDocs: true,
    setup: {
      variables: [],
      database: { migrateCommand: 'npm run db:migrate' },
      keyAuth: { routes: '/v1/', permissions: ['tasks.read', 'tasks.write'] },
    },
    screenshotAlt: 'Projects & Tasks API',
  },
  {
    slug: 'fastapi',
    name: 'Bookmarks & Collections API',
    framework: 'FastAPI',
    summary:
      'REST API for saving links and organizing them into collections, with user accounts, JWT sign-in, and an interactive OpenAPI reference.',
    categoryLabel: 'REST API',
    categories: ['REST APIs'],
    runtimes: ['Python'],
    stack: ['FastAPI', 'Python', 'SQLAlchemy', 'Alembic'],
    database: 'Postgres',
    hasApiDocs: true,
    setup: {
      variables: [{ name: 'JWT_SECRET', value: 'a random string of at least 32 characters' }],
      database: {
        migrateCommand: 'uv run alembic upgrade head',
        alsoNeeds: 'JWT_SECRET',
      },
    },
    screenshotAlt: 'Bookmarks & Collections API',
  },
];

export const templates: Template[] = definitions.map((definition) => {
  const demoHost = `${definition.slug}.unkeytemplates.com`;
  const repoUrl = `https://github.com/unkey-templates/${definition.slug}`;

  return {
    ...definition,
    demoHost,
    demoUrl: `https://${demoHost}${definition.demoPath ?? ''}`,
    apiDocsUrl: definition.hasApiDocs ? `https://${demoHost}/docs` : undefined,
    repoUrl,
    forkUrl: `${repoUrl}/fork`,
    screenshotSrc: `/screenshots/${definition.slug}.png`,
  };
});
