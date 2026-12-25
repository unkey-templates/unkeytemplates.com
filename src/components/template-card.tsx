import Image from 'next/image';
import { ArrowUpRight, Maximize2 } from 'lucide-react';

import type { Template } from '@/data/templates';
import { cn } from '@/lib/utils';

import { LinkButton } from './link-button';

interface TemplateCardProps {
  template: Template;
  wide: boolean;
  priority: boolean;
  onPreview: () => void;
  onDeploy: () => void;
}

const textLink =
  'inline-flex h-10 items-center text-sm leading-none font-medium tracking-tight text-gray-60 transition-colors duration-200 hover:text-foreground';

export function TemplateCard({ template, wide, priority, onPreview, onDeploy }: TemplateCardProps) {
  const { name, screenshot } = template;

  return (
    <article className={cn('flex h-full flex-col border-r border-b', wide && 'lg:flex-row')}>
      <button
        type="button"
        onClick={onPreview}
        aria-label={`Enlarge screenshot of ${name}`}
        className={cn(
          'group relative block w-full shrink-0 overflow-hidden border-b bg-gray-8 px-5 pt-5 focus-visible:outline-offset-[-2px] md:px-8 md:pt-8',
          wide && 'lg:flex lg:w-[58%] lg:items-center lg:border-r lg:border-b-0 lg:p-10',
        )}
      >
        <span className="relative block aspect-[16/10] w-full overflow-hidden">
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            fill
            quality={90}
            priority={priority}
            sizes={
              wide ? '(min-width: 1024px) 55vw, 100vw' : '(min-width: 1024px) 46vw, 100vw'
            }
            className="object-cover object-top"
          />
        </span>
        <span
          className="absolute right-0 bottom-0 flex size-10 items-center justify-center bg-background text-gray-60 transition-colors duration-200 group-hover:bg-foreground group-hover:text-background"
          aria-hidden
        >
          <Maximize2 className="size-4" />
        </span>
      </button>

      <div className={cn('flex flex-1 flex-col p-5 md:p-8', wide && 'lg:p-10')}>
        <div className="flex items-center justify-between gap-4 text-xs leading-none font-medium tracking-tight">
          <span className="text-gray-60 uppercase">{template.categoryLabel}</span>
          <span className="text-gray-60">{template.framework}</span>
        </div>

        <h2 className="mt-4 text-xl leading-snug tracking-tight text-pretty lg:text-2xl">{name}</h2>
        <a
          href={template.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-1.5 inline-flex w-fit items-center gap-1 text-[0.9375rem] font-medium tracking-tight text-primary"
        >
          {template.demoHost}
          <ArrowUpRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </a>
        <p className="mt-4 max-w-[38rem] text-[0.9375rem] leading-relaxed text-pretty text-gray-70">
          {template.summary}
        </p>

        <ul aria-label="Stack" className="mt-5 flex flex-wrap gap-1.5">
          {template.stack.map((item) => (
            <li
              key={item}
              className="border px-2 py-1.5 text-xs leading-none font-medium tracking-tight text-gray-80"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="border-t pt-5">
            <h3 className="text-sm leading-none font-medium tracking-tight">Deploy path</h3>
            <p className="mt-2.5 max-w-[38rem] text-sm leading-relaxed text-pretty text-gray-60">
              {template.deployPath}
            </p>
            <button
              type="button"
              onClick={onDeploy}
              aria-label={`Show deploy steps for ${name}`}
              className="mt-2 inline-flex h-8 items-center text-sm font-medium tracking-tight text-primary hover:underline hover:underline-offset-4"
            >
              Show deploy steps
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex gap-2">
              <LinkButton
                href={template.demoUrl}
                size="small"
                aria-label={`Open the ${name} live demo`}
              >
                Live demo
              </LinkButton>
              <LinkButton
                href={template.forkUrl}
                size="small"
                variant="secondary"
                aria-label={`Fork and deploy ${name}`}
              >
                Fork and deploy
              </LinkButton>
            </div>
            <a
              href={template.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
              aria-label={`${name} repository on GitHub`}
            >
              GitHub
            </a>
            {template.guideUrl ? (
              <a
                href={template.guideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
                aria-label={`${name} deploy guide in the Unkey docs`}
              >
                Guide
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
