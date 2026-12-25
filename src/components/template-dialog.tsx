'use client';

import { Fragment, useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

import { DASHBOARD_URL } from '@/data/site';
import type { Template } from '@/data/templates';
import { cn } from '@/lib/utils';

import { LinkButton } from './link-button';

export type DialogView = 'preview' | 'deploy';

interface TemplateDialogProps {
  template: Template | null;
  view: DialogView;
  onClose: () => void;
}

const inlineLink = 'text-primary hover:underline hover:underline-offset-4';

function Code({ children }: { children: ReactNode }) {
  return (
    <code className="border bg-gray-8 px-1.5 py-0.5 font-mono text-[0.8125rem] [overflow-wrap:anywhere] text-gray-90">
      {children}
    </code>
  );
}

function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[1.75rem_minmax(0,1fr)] border-b py-5 last:border-b-0">
      <span className="font-display text-xl leading-none text-gray-50" aria-hidden>
        {number}
      </span>
      <div>
        <h3 className="text-base leading-tight font-medium tracking-tight">{title}</h3>
        <div className="mt-2 flex flex-col gap-3 text-[0.9375rem] leading-relaxed text-gray-60">
          {children}
        </div>
      </div>
    </li>
  );
}

function CodeList({ items }: { items: string[] }) {
  return items.map((item, index) => (
    <Fragment key={item}>
      {index > 0 ? ' and ' : null}
      <Code>{item}</Code>
    </Fragment>
  ));
}

function DeployInstructions({ template }: { template: Template }) {
  const { variables, database, keyAuth, dockerfilePath } = template.setup;
  const steps: { title: string; body: ReactNode }[] = [
    {
      title: 'Fork the repo',
      body: (
        <p>
          <a href={template.forkUrl} target="_blank" rel="noopener noreferrer" className={inlineLink}>
            Fork unkey-templates/{template.slug} on GitHub
          </a>{' '}
          to your own account or organization.
        </p>
      ),
    },
    {
      title: 'Create a project on Unkey',
      body: (
        <>
          <p>
            In the{' '}
            <a href={DASHBOARD_URL} target="_blank" rel="noopener noreferrer" className={inlineLink}>
              Unkey dashboard
            </a>
            , create a project from a GitHub repository and pick your fork. Your workspace needs a
            Compute plan.
          </p>
          {dockerfilePath ? (
            <p>
              Under App settings, Build, set the Dockerfile path to <Code>{dockerfilePath}</Code>.
            </p>
          ) : null}
        </>
      ),
    },
  ];

  if (variables.length > 0) {
    steps.push({
      title: 'Add environment variables',
      body: (
        <ul className="flex flex-col gap-2">
          {variables.map((variable) => (
            <li key={variable.name}>
              <Code>{variable.name}</Code>: {variable.value}
            </li>
          ))}
        </ul>
      ),
    });
  }

  if (database) {
    steps.push(
      {
        title: 'Connect Postgres',
        body: (
          <p>
            On the project&apos;s Databases page, connect a PlanetScale Postgres database to the
            app. Under Advanced options, set the read-write URL to <Code>DATABASE_URL</Code> and the
            unpooled URL to <Code>DATABASE_UNPOOLED_URL</Code>.
          </p>
        ),
      },
      {
        title: 'Create the tables',
        body: (
          <>
            <p>
              Create an admin role in PlanetScale and copy its direct connection string. In a clone
              of your fork, set <Code>DATABASE_URL</Code> to that string
              {database.alsoNeeds ? (
                <>
                  {' '}
                  and <Code>{database.alsoNeeds}</Code> to the value you chose above
                </>
              ) : null}
              , then run:
            </p>
            <pre className="overflow-x-auto border bg-gray-8 px-3 py-2.5 font-mono text-[0.8125rem] leading-normal text-gray-90">
              <code>{database.migrateCommand}</code>
            </pre>
          </>
        ),
      },
    );
  }

  if (keyAuth) {
    steps.push({
      title: 'Protect the API with Unkey keys',
      body: (
        <p>
          Create a keyspace, then add a Key Auth policy to the app&apos;s gateway for{' '}
          {keyAuth.routes}.
          {keyAuth.permissions.length > 0 ? (
            <>
              {' '}
              Give your API keys the <CodeList items={keyAuth.permissions} />{' '}
              {keyAuth.permissions.length === 1 ? 'permission' : 'permissions'}.
            </>
          ) : null}
        </p>
      ),
    });
  }

  steps.push({
    title: 'Deploy',
    body: (
      <p>
        Set the health check path to <Code>/healthz</Code> in App settings, then create a production
        deployment. After that, every push to your main branch ships to production and other branches
        get previews.
      </p>
    ),
  });

  return (
    <ol className="px-5 md:px-8">
      {steps.map((step, index) => (
        <Step key={step.title} number={index + 1} title={step.title}>
          {step.body}
        </Step>
      ))}
    </ol>
  );
}

export function TemplateDialog({ template, view, onClose }: TemplateDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (template && !dialog.open) dialog.showModal();
    if (!template && dialog.open) dialog.close();
  }, [template]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="template-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        // The panel fills the dialog, so a click on the dialog itself is a backdrop click.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={cn(
        'm-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-none overflow-hidden border border-gray-20 bg-background text-foreground backdrop:bg-black/80',
        view === 'preview' ? 'md:w-[min(72rem,calc(100%-4rem))]' : 'md:w-[38rem]',
      )}
    >
      {template ? (
        <div className="flex max-h-[calc(100dvh-2rem-2px)] flex-col">
          <div className="flex items-center justify-between gap-4 border-b py-3 pr-3 pl-5 md:pl-8">
            <h2
              id="template-dialog-title"
              className="text-base leading-snug font-medium tracking-tight"
            >
              {view === 'deploy' ? `How to deploy ${template.name}` : template.name}
            </h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close"
              className="flex size-10 shrink-0 items-center justify-center text-gray-60 transition-colors hover:text-foreground"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {view === 'preview' ? (
              <div className="relative aspect-[16/10] w-full bg-gray-8">
                <Image
                  src={template.screenshotSrc}
                  alt={template.screenshotAlt}
                  fill
                  quality={90}
                  sizes="(min-width: 1216px) 72rem, 100vw"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <DeployInstructions template={template} />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t px-5 py-4 md:px-8">
            {view === 'preview' ? (
              <LinkButton href={template.demoUrl} size="small">
                Live demo
              </LinkButton>
            ) : (
              <LinkButton href={template.forkUrl} size="small">
                Fork on GitHub
              </LinkButton>
            )}
            {view === 'preview' ? (
              <LinkButton href={template.repoUrl} size="small" variant="secondary">
                GitHub
              </LinkButton>
            ) : (
              <LinkButton
                href={template.guideUrl ?? `${template.repoUrl}#readme`}
                size="small"
                variant="secondary"
              >
                {template.guideUrl ? 'Read the guide' : 'Read the README'}
              </LinkButton>
            )}
            {template.apiDocsUrl ? (
              <LinkButton href={template.apiDocsUrl} size="small" variant="secondary">
                API docs
              </LinkButton>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
