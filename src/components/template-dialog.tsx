'use client';

import { useEffect, useRef, type ReactNode } from 'react';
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

function DeployInstructions({ template }: { template: Template }) {
  const { variables, migrateCommand } = template.setup;
  const steps: { title: string; body: ReactNode }[] = [
    {
      title: 'Fork the repo',
      body: (
        <p>
          <a href={template.forkUrl} target="_blank" rel="noopener noreferrer" className={inlineLink}>
            Fork unkey-templates/{template.slug}
          </a>{' '}
          to your own GitHub account or organization.
        </p>
      ),
    },
    {
      title: 'Connect it in app.unkey.com',
      body: (
        <p>
          In the{' '}
          <a href={DASHBOARD_URL} target="_blank" rel="noopener noreferrer" className={inlineLink}>
            dashboard
          </a>
          , create a project from a GitHub repository and pick your fork. {template.buildSetting}
        </p>
      ),
    },
  ];

  if (migrateCommand || variables.length > 0) {
    steps.push({
      title: migrateCommand ? 'Set up the database and variables' : 'Set the variables',
      body: (
        <>
          {migrateCommand ? (
            <>
              <p>
                On the project&apos;s Databases page, connect a Postgres database. Map the
                read-write URL to <Code>DATABASE_URL</Code> and the unpooled URL to{' '}
                <Code>DATABASE_UNPOOLED_URL</Code>.
              </p>
              <div>
                <p>Apply the schema from your machine with a database role that can change it:</p>
                <pre className="mt-2 overflow-x-auto border bg-gray-8 px-3 py-2.5 font-mono text-[0.8125rem] leading-normal text-gray-90">
                  <code>{migrateCommand}</code>
                </pre>
              </div>
            </>
          ) : null}
          {variables.length > 0 ? (
            <div>
              <p>Set these environment variables:</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {variables.map((variable) => (
                  <li key={variable}>
                    <Code>{variable}</Code>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </>
      ),
    });
  }

  steps.push({
    title: 'Deploy',
    body: (
      <p>
        On the Deployments page, create a production deployment. After that, a push to your main
        branch ships to production and other branches get previews.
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
              {view === 'deploy' ? `Deploy ${template.name}` : template.name}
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
              <Image
                src={template.screenshot.src}
                alt={template.screenshot.alt}
                width={template.screenshot.width}
                height={template.screenshot.height}
                quality={90}
                sizes="(min-width: 1216px) 72rem, 100vw"
                className="h-auto w-full"
              />
            ) : (
              <DeployInstructions template={template} />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t px-5 py-4 md:px-8">
            {view === 'preview' ? (
              <>
                <LinkButton href={template.demoUrl} size="small">
                  Live demo
                </LinkButton>
                <LinkButton href={template.repoUrl} size="small" variant="secondary">
                  GitHub
                </LinkButton>
              </>
            ) : (
              <>
                <LinkButton href={template.forkUrl} size="small">
                  Fork the repo
                </LinkButton>
                <LinkButton
                  href={template.guideUrl ?? `${template.repoUrl}#readme`}
                  size="small"
                  variant="secondary"
                >
                  {template.guideUrl ? 'Read the guide' : 'Full README'}
                </LinkButton>
              </>
            )}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
