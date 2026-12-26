import { deployOverview, deploySteps, type DeployStep } from '@/data/deploy-steps';
import { DASHBOARD_URL, DOCS_URL, GITHUB_URL, SITE_NAME, SITE_URL } from '@/data/site';
import { templates, type Template } from '@/data/templates';

const numbered = (steps: DeployStep[]) =>
  steps
    .map(({ title, body }, index) => `${index + 1}. **${title}**\n\n${body.replace(/^(?=.)/gm, '   ')}`)
    .join('\n\n');

const templateSection = (template: Template) => `## ${template.name} (${template.framework})

${template.summary}

- Framework: ${template.framework}
- Categories: ${template.categories.join(', ')}
- Stack: ${template.stack.join(', ')}
- Database: ${template.database}
- Live demo: ${template.demoUrl}
${template.apiDocsUrl ? `- API docs: ${template.apiDocsUrl}\n` : ''}- GitHub: ${template.repoUrl}
- Fork: ${template.forkUrl}
${template.guideUrl ? `- Guide: ${template.guideUrl}\n` : ''}
### How to deploy ${template.name}

${numbered(deploySteps(template))}`;

const document = `# ${SITE_NAME}

> Open source apps and APIs you can fork and run on Unkey. Every template is MIT licensed, has its own GitHub repository, and has a live demo.

## How deploying works

${numbered(deployOverview)}

${templates.map(templateSection).join('\n\n')}

## Links

- [Template gallery](${SITE_URL})
- [Unkey docs](${DOCS_URL})
- [Unkey dashboard](${DASHBOARD_URL})
- [All template repositories](${GITHUB_URL})
`;

export const GET = () => new Response(document);
