'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';

import {
  CATEGORIES,
  RUNTIMES,
  templates,
  type Category,
  type Runtime,
  type Template,
} from '@/data/templates';
import { cn } from '@/lib/utils';

import { TemplateCard } from './template-card';
import { TemplateDialog, type DialogView } from './template-dialog';

const searchIndex = new Map(
  templates.map((template) => [
    template.slug,
    [
      template.slug,
      template.name,
      template.framework,
      template.summary,
      template.categoryLabel,
      ...template.runtimes,
      ...template.stack,
    ]
      .join(' ')
      .toLowerCase(),
  ]),
);

interface FilterButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function FilterButton({ label, active, onClick }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        '-ml-px h-10 shrink-0 border px-3.5 text-sm leading-none font-medium tracking-tight transition-colors duration-200 first:ml-0 focus-visible:z-10',
        active
          ? 'relative border-foreground bg-foreground text-background'
          : 'text-gray-60 hover:text-foreground',
      )}
    >
      {label}
    </button>
  );
}

export function Gallery() {
  const [category, setCategory] = useState<Category | null>(null);
  const [runtime, setRuntime] = useState<Runtime | null>(null);
  const [query, setQuery] = useState('');
  const [dialog, setDialog] = useState<{ template: Template; view: DialogView } | null>(null);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return templates.filter(
      (template) =>
        (!category || template.categories.includes(category)) &&
        (!runtime || template.runtimes.includes(runtime)) &&
        terms.every((term) => searchIndex.get(template.slug)?.includes(term)),
    );
  }, [category, runtime, query]);

  const clear = () => {
    setCategory(null);
    setRuntime(null);
    setQuery('');
  };

  return (
    <section aria-label="Templates" className="container pt-12 md:pt-20">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div role="group" aria-label="Filter by category" className="flex">
          <FilterButton label="All" active={!category} onClick={() => setCategory(null)} />
          {CATEGORIES.map((item) => (
            <FilterButton
              key={item}
              label={item}
              active={category === item}
              onClick={() => setCategory(category === item ? null : item)}
            />
          ))}
        </div>

        <div role="group" aria-label="Filter by runtime" className="flex">
          {RUNTIMES.map((item) => (
            <FilterButton
              key={item}
              label={item}
              active={runtime === item}
              onClick={() => setRuntime(runtime === item ? null : item)}
            />
          ))}
        </div>

        <label className="relative block lg:ml-auto lg:w-80">
          <span className="sr-only">Search templates</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-gray-50"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or stack"
            className="h-10 w-full border bg-background pr-3.5 pl-10 text-base tracking-tight transition-colors duration-200 placeholder:text-gray-50 focus:border-foreground focus:outline-none md:text-sm"
          />
        </label>
      </div>

      <p role="status" className="sr-only">
        {results.length} {results.length === 1 ? 'template' : 'templates'} shown
      </p>

      {results.length > 0 ? (
        <ul className="mt-6 grid border-t border-l lg:grid-cols-2">
          {results.map((template, index) => {
            // An odd count leads with one full-width card, so the grid never ends on a gap.
            const wide = index === 0 && results.length % 2 === 1;
            return (
              <li key={template.slug} id={template.slug} className={cn(wide && 'lg:col-span-2')}>
                <TemplateCard
                  template={template}
                  wide={wide}
                  priority={index === 0}
                  onPreview={() => setDialog({ template, view: 'preview' })}
                  onDeploy={() => setDialog({ template, view: 'deploy' })}
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-6 flex flex-col items-start gap-5 border p-6 md:p-10">
          <p className="text-lg tracking-tight">No templates match those filters.</p>
          <button
            type="button"
            onClick={clear}
            className="h-10 border border-foreground px-4 text-sm font-medium tracking-tight transition-colors hover:bg-gray-12"
          >
            Clear filters
          </button>
        </div>
      )}

      <TemplateDialog
        template={dialog?.template ?? null}
        view={dialog?.view ?? 'preview'}
        onClose={() => setDialog(null)}
      />
    </section>
  );
}
