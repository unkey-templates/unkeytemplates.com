import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';

import { footerSections, UNKEY_URL } from '@/data/site';

export function Footer() {
  return (
    <footer className="w-full pt-10 pb-12 lg:pt-11 lg:pb-18">
      <div className="container flex flex-col gap-y-10 lg:flex-row lg:items-start lg:gap-x-20 xl:gap-x-40">
        <div className="flex max-w-72 flex-col gap-y-8 lg:shrink-0 lg:gap-y-10">
          <a className="inline-flex w-fit" href={UNKEY_URL}>
            <Image src="/logo-light.svg" alt="Unkey" width={83} height={28} />
          </a>
          <div className="flex flex-col gap-y-4 text-sm leading-tight font-medium">
            <p className="text-gray-80">The Developer Platform for Everything You Ship.</p>
            <p className="text-gray-50">© 2026 Unkeyed, Inc. All rights reserved.</p>
            <a
              className="inline-flex w-fit items-center gap-x-1.5 rounded-full border border-gray-40/40 px-3 py-1.5 text-xs leading-none font-medium tracking-tight text-gray-60 transition-colors duration-200 hover:border-gray-60/60 hover:text-white"
              href="https://trust.inc/unkey"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShieldCheck className="size-3.5" aria-hidden />
              SOC 2 Type II Certified
            </a>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="grid w-full flex-1 grid-cols-2 gap-x-8 gap-y-10 text-[0.9375rem] leading-snug font-medium tracking-tight md:grid-cols-4 lg:gap-8"
        >
          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-y-5">
              <h2>{section.title}</h2>
              <ul className="flex flex-col gap-y-3 text-gray-60">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-200 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
