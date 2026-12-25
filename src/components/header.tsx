'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { DASHBOARD_URL, headerLinks, UNKEY_URL } from '@/data/site';
import { cn } from '@/lib/utils';

import { LinkButton } from './link-button';

const bar = 'absolute left-0 block h-0.5 w-full bg-background transition-all duration-300';

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 pt-2.5">
      <div className="container flex items-center gap-1">
        <div className="flex h-11 flex-1 items-center justify-between bg-foreground pl-5 md:pl-6">
          <div className="flex items-center gap-3">
            <a href={UNKEY_URL} className="shrink-0">
              <Image src="/logo-dark.svg" alt="Unkey" width={83} height={28} priority />
            </a>
            <span className="h-4 w-px bg-gray-70" aria-hidden />
            <Link href="/" className="text-sm leading-none font-medium tracking-tight text-background">
              Templates
            </Link>
          </div>
          <nav aria-label="Primary navigation" className="hidden h-full md:flex">
            {headerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-full items-center px-5 text-sm leading-none font-medium tracking-tight text-background transition-colors hover:text-gray-40"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <LinkButton href={DASHBOARD_URL} variant="secondary" className="hidden px-6 md:inline-flex">
          Dashboard
        </LinkButton>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex size-11 items-center justify-center bg-foreground md:hidden"
        >
          <span className="relative size-5">
            <span className={cn(bar, open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-1')} />
            <span className={cn(bar, 'top-1/2 -translate-y-1/2', open && 'opacity-0')} />
            <span className={cn(bar, open ? 'bottom-1/2 translate-y-1/2 -rotate-45' : 'bottom-1')} />
          </span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        hidden={!open}
        className="absolute inset-x-5 top-full mt-1 bg-foreground px-5 pt-2 pb-5 md:hidden"
      >
        {headerLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="block border-b border-gray-90 py-3.5 text-base font-medium tracking-tight text-background"
          >
            {link.label}
          </a>
        ))}
        <LinkButton
          href={DASHBOARD_URL}
          variant="secondary"
          className="mt-5 w-full"
          onClick={() => setOpen(false)}
        >
          Dashboard
        </LinkButton>
      </nav>
    </header>
  );
}
