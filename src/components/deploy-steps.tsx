import { DASHBOARD_URL, DOCS_URL } from '@/data/site';

import { LinkButton } from './link-button';

const steps = [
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

export function DeploySteps() {
  return (
    <section aria-labelledby="deploy-heading" className="container pt-20 pb-20 md:pt-28 md:pb-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2
          id="deploy-heading"
          className="font-display text-[1.75rem] leading-[1.125] md:text-[2.5rem]"
        >
          From fork to production
        </h2>
        <div className="flex gap-3">
          <LinkButton href={DASHBOARD_URL}>Open dashboard</LinkButton>
          <LinkButton href={DOCS_URL} variant="secondary">
            Read the docs
          </LinkButton>
        </div>
      </div>

      <ol className="mt-10 grid border md:mt-12 md:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col border-b p-6 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 lg:p-10"
          >
            <span
              className="font-display text-4xl leading-none text-gray-40 lg:text-5xl"
              aria-hidden
            >
              {index + 1}
            </span>
            <h3 className="mt-8 text-lg leading-snug font-medium tracking-tight lg:mt-16 lg:text-xl">
              {step.title}
            </h3>
            <p className="mt-2 max-w-[26rem] text-[0.9375rem] leading-relaxed text-gray-60">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
