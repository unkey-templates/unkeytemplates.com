import { DASHBOARD_URL } from './site';
import type { Template } from './templates';

export interface DeployStep {
  title: string;
  /** Markdown. */
  body: string;
}

export const deployOverview: DeployStep[] = [
  {
    title: 'Fork the repo',
    body: 'Every template is MIT licensed and lives in its own GitHub repository. Your fork is yours to change.',
  },
  {
    title: 'Connect it to Unkey',
    body: 'In the dashboard, create a project from your fork, then add its environment variables. Apps that store data also need a Postgres database, which you can connect in the same place.',
  },
  {
    title: 'Deploy',
    body: 'Create a production deployment. After that, every push to your main branch ships to production and other branches get previews.',
  },
];

const paragraphs = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join('\n\n');

export function deploySteps(template: Template): DeployStep[] {
  const { variables, database, keyAuth, dockerfilePath } = template.setup;

  const steps: DeployStep[] = [
    {
      title: 'Fork the repo',
      body: `[Fork unkey-templates/${template.slug} on GitHub](${template.forkUrl}) to your own account or organization.`,
    },
    {
      title: 'Create a project on Unkey',
      body: paragraphs(
        `In the [Unkey dashboard](${DASHBOARD_URL}), create a project from a GitHub repository and pick your fork. Your workspace needs a Compute plan.`,
        dockerfilePath &&
          `Under App settings, Build, set the Dockerfile path to \`${dockerfilePath}\`.`,
      ),
    },
  ];

  if (variables.length > 0) {
    steps.push({
      title: 'Add environment variables',
      body: variables.map(({ name, value }) => `- \`${name}\`: ${value}`).join('\n'),
    });
  }

  if (database) {
    steps.push({
      title: 'Connect Postgres',
      body: paragraphs(
        "On the project's Databases page, connect a PlanetScale Postgres database to the app. Under Advanced options, set the read-write URL to `DATABASE_URL` and the unpooled URL to `DATABASE_UNPOOLED_URL`.",
        `The tables are defined by the migrations in the repository. See the [template README](${template.repoUrl}#readme).`,
      ),
    });
  }

  if (keyAuth) {
    const { routes, permissions } = keyAuth;
    const names = permissions.map((permission) => `\`${permission}\``).join(' and ');
    const grant = ` Give your API keys the ${names} ${permissions.length === 1 ? 'permission' : 'permissions'}.`;

    steps.push({
      title: 'Protect the API with Unkey keys',
      body: `Create a keyspace, then add a Key Auth policy to the app's gateway for ${routes}.${permissions.length > 0 ? grant : ''}`,
    });
  }

  steps.push({
    title: 'Deploy',
    body: 'Set the health check path to `/healthz` in App settings, then create a production deployment. After that, every push to your main branch ships to production and other branches get previews.',
  });

  return steps;
}
