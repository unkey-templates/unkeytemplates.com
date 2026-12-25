import Image from 'next/image';
import { ArrowUpRight, Maximize2 } from 'lucide-react';

import type { Template } from '@/data/templates';
import { cn } from '@/lib/utils';

import { LinkButton, buttonStyles } from './link-button';

interface TemplateCardProps {
  template: Template;
  priority: boolean;
  onPreview: () => void;
  onDeploy: () => void;
}

export function TemplateCard({ template, priority, onPreview, onDeploy }: TemplateCardProps) {
  const { name } = template;

  return (
    <article className="flex h-full flex-col border">
      <button
        type="button"
        onClick={onPreview}
        aria-label={`Enlarge screenshot of ${name}`}
        className="group relative block aspect-[16/10] w-full shrink-0 overflow-hidden border-b bg-gray-8 focus-visible:outline-offset-[-2px]"
      >
        <Image
          src={template.screenshotSrc}
          alt={template.screenshotAlt}
          fill
          quality={90}
          priority={priority}
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="object-cover object-top"
        />
        <span
          className="absolute right-3 bottom-3 flex size-9 items-center justify-center border bg-background text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden
        >
          <Maximize2 className="size-4" />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 md:p-8">
        <div className="flex items-center justify-between gap-4 text-xs leading-none font-medium tracking-tight text-gray-60">
          <span>{template.categoryLabel}</span>
          <span>{template.framework}</span>
        </div>

        <h2 className="mt-4 text-xl leading-snug tracking-tight text-pretty lg:text-2xl">{name}</h2>
        <p className="mt-3 max-w-[38rem] text-[0.9375rem] leading-relaxed text-pretty text-gray-70">
          {template.summary}
        </p>

        <div className="mt-auto pt-6">
          <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-y-2.5 border-t pt-5 text-sm leading-snug tracking-tight">
            <dt className="text-gray-60">Stack</dt>
            <dd className="text-gray-90">{template.stack.join(', ')}</dd>
            <dt className="text-gray-60">Database</dt>
            <dd className="text-gray-90">{template.database}</dd>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
            <LinkButton
              href={template.demoUrl}
              size="small"
              aria-label={`Live demo of ${name}`}
              className="px-3 sm:px-4"
            >
              Live demo
            </LinkButton>
            <button
              type="button"
              onClick={onDeploy}
              aria-haspopup="dialog"
              aria-label={`How to deploy ${name}`}
              className={cn(buttonStyles({ variant: 'secondary', size: 'small' }), 'px-3 sm:px-4')}
            >
              How to deploy
            </button>
            <a
              href={template.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${name}`}
              className="inline-flex h-10 items-center gap-1 text-sm leading-none font-medium tracking-tight text-gray-60 transition-colors duration-200 hover:text-foreground"
            >
              GitHub
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
