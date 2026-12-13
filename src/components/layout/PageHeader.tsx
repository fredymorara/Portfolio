import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  backHref: string;
  backLabel: string;
  title: string;
  description?: string;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}

export default function PageHeader({
  backHref,
  backLabel,
  title,
  description,
  meta,
  actions,
  aside,
}: PageHeaderProps) {
  return (
    <header className="mb-12 border-b border-white/10 pb-10 md:mb-16 md:pb-12">
      <Link href={backHref} className="text-link text-link-back mb-10 md:mb-12">
        <ArrowLeft size={16} strokeWidth={1.6} />
        <span>{backLabel}</span>
      </Link>

      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-medium tracking-[-0.05em] text-white text-balance sm:text-5xl md:text-7xl">
            {title}
          </h1>

          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/60 text-pretty">
              {description}
            </p>
          )}

          {meta && <div className="mt-6">{meta}</div>}

          {actions && (
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
              {actions}
            </div>
          )}
        </div>

        {aside && <div className="shrink-0">{aside}</div>}
      </div>
    </header>
  );
}
