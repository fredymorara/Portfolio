import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { Children, isValidElement, type ComponentProps, type ReactNode } from 'react';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Metadata } from 'next';
import {
  projects,
  getProjectBySlug,
  getAllSlugs,
  getProjectCategories,
  ProjectCategory,
} from '@/data/projects';

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: 'Web App',
  ai: 'AI',
  cloud: 'Cloud',
  fullstack: 'Full-Stack',
};

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Readonly<{
  params: Promise<{ slug: string }>;
}>): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  const siteUrl = 'https://freddymorara.tech';
  const pageUrl = `${siteUrl}/work/${slug}`;
  const title = `${project.title} | ${project.subtitle}`;
  const description = `${project.description} Technical case study covering architecture, stack (${project.stack.slice(0, 5).join(', ')}), and implementation.`;
  const imageUrl = project.screenshot
    ? `${siteUrl}${project.screenshot}`
    : `${siteUrl}/opengraph-image.jpg`;

  return {
    title,
    description,
    keywords: [
      project.title,
      ...project.stack,
      'Full-Stack Developer Kenya',
      'AI Engineer',
      'Software Engineer Portfolio',
      'Fredrick Momanyi Morara',
      'Technical Case Study',
      project.category,
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title,
      description,
      siteName: 'Fredrick Momanyi Morara Portfolio',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${project.title} application preview`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

interface CaseStudySection {
  id: string;
  title: string;
  slug: string;
  occurrence: number;
}

function headingText(children: ReactNode): string {
  return Children.toArray(children)
    .map((child) => {
      if (typeof child === 'string' || typeof child === 'number') return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) return headingText(child.props.children);
      return '';
    })
    .join('')
    .trim();
}

function headingSlug(title: string): string {
  return title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'section';
}

function getCaseStudySections(content: string): CaseStudySection[] {
  const occurrences = new Map<string, number>();

  return Array.from(content.matchAll(/^##\s+(.+)$/gm), ([, rawTitle]) => {
    const title = rawTitle.replace(/[`*_~]/g, '').trim();
    const slug = headingSlug(title);
    const occurrence = occurrences.get(slug) ?? 0;
    occurrences.set(slug, occurrence + 1);

    return {
      id: occurrence === 0 ? slug : `${slug}-${occurrence + 1}`,
      title,
      slug,
      occurrence,
    };
  });
}

function createMdxComponents(sections: CaseStudySection[]) {
  const occurrences = new Map<string, number>();

  return {
    h2: ({ children, ...props }: ComponentProps<'h2'>) => {
      const slug = headingSlug(headingText(children));
      const occurrence = occurrences.get(slug) ?? 0;
      occurrences.set(slug, occurrence + 1);
      const section = sections.find((item) => item.slug === slug && item.occurrence === occurrence);

      return (
        <h2 {...props} id={section?.id ?? slug}>
          {children}
        </h2>
      );
    },
  };
}

export default async function ProjectDocPage({
  params,
}: Readonly<{
  params: Promise<{ slug: string }>;
}>) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  if (!project) notFound();

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  const filePath = path.join(process.cwd(), 'content', 'projects', `${slug}.mdx`);
  const hasMdx = fs.existsSync(filePath);

  let mdxContent: string | null = null;
  if (hasMdx) {
    const raw = fs.readFileSync(filePath, 'utf8');
    const { content } = matter(raw);
    mdxContent = content;
  }
  const sections = mdxContent ? getCaseStudySections(mdxContent) : [];
  const mdxComponents = createMdxComponents(sections);

  const siteUrl = 'https://freddymorara.tech';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['TechArticle', 'SoftwareApplication'],
        '@id': `${siteUrl}/work/${slug}#article`,
        headline: `${project.title} | ${project.subtitle}`,
        name: project.title,
        description: project.description,
        applicationCategory: 'WebApplication',
        operatingSystem: 'Web',
        inLanguage: 'en-US',
        url: `${siteUrl}/work/${slug}`,
        author: {
          '@type': 'Person',
          name: 'Fredrick Momanyi Morara',
          url: siteUrl,
          jobTitle: 'Software Engineer & AI Developer',
        },
        publisher: {
          '@type': 'Person',
          name: 'Fredrick Momanyi Morara',
          url: siteUrl,
        },
        codeRepository: project.links.github,
        sameAs: project.links.live || project.links.github,
        softwareRequirements: project.stack.join(', '),
        keywords: project.stack.join(', '),
        image: project.screenshot
          ? `${siteUrl}${project.screenshot}`
          : `${siteUrl}/opengraph-image.jpg`,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/work/${slug}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${siteUrl}/work` },
          { '@type': 'ListItem', position: 3, name: project.title, item: `${siteUrl}/work/${slug}` },
        ],
      },
    ],
  };

  const categories = getProjectCategories(project)
    .map((c) => CATEGORY_LABELS[c])
    .join(' / ');

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1680px] px-5 pb-20 pt-28 text-white sm:px-6 md:px-8 md:pb-28 md:pt-36 xl:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="mb-12 border-b border-white/10 pb-10 md:mb-16 md:pb-12">
        <Link href="/work" className="text-link text-link-back mb-10 md:mb-12">
          <ArrowLeft size={16} strokeWidth={1.6} />
          <span>All projects</span>
        </Link>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.7fr)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            <h1 className="text-4xl font-medium tracking-[-0.05em] text-white text-balance sm:text-5xl md:text-7xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/60 text-pretty">
              {project.subtitle}
            </p>
          </div>

          <div className="min-w-0 border-y border-white/10 py-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/55">
              <span>{project.date}</span>
              <span className="h-1 w-1 rounded-full bg-accent-sunset-start" aria-hidden="true" />
              <span>{categories}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70 text-pretty">
              {project.stack.join(' · ')}
            </p>
            {(project.links.live || project.links.github) && (
              <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    <span>View live</span>
                    <ArrowUpRight size={16} strokeWidth={1.6} />
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    <span>Source on GitHub</span>
                    <Github size={16} strokeWidth={1.6} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {project.screenshot && (
        <div className="mb-12 overflow-hidden border border-white/10 bg-card-bg md:mb-16">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={project.screenshot}
              alt={`${project.title} preview`}
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(18rem,0.8fr)] lg:gap-16 xl:gap-20">
        {mdxContent ? (
          <article
            className="prose prose-invert prose-lg order-2 w-full max-w-[74ch] lg:order-1
            prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-white prose-headings:text-balance
            prose-p:text-white/65 prose-p:leading-relaxed prose-p:text-pretty
            prose-blockquote:font-Outfit prose-blockquote:not-italic prose-blockquote:border-l-accent-sunset-start prose-blockquote:text-white/65
            prose-a:text-accent-sunset-start prose-a:no-underline hover:prose-a:underline
            prose-strong:text-white prose-strong:font-medium
            prose-code:text-accent-sunset-start prose-code:before:content-none prose-code:after:content-none
            prose-ul:text-white/65 prose-li:marker:text-white/40 [&_li]:text-pretty"
          >
            <MDXRemote source={mdxContent} components={mdxComponents} />
          </article>
        ) : (
          <div className="border-t border-white/10 py-12">
            <p className="text-lg text-white/60">
              Detailed write-up in progress. Use the live site or GitHub links above to inspect the code.
            </p>
          </div>
        )}

        {sections.length > 0 && (
          <>
            <details className="order-1 border-y border-white/10 py-4 lg:hidden">
              <summary className="min-h-11 cursor-pointer py-3 font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/70">
                On this page
              </summary>
              <ul className="space-y-1 pb-3">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-flex min-h-11 items-center text-sm text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            <aside className="order-2 hidden lg:block">
              <nav
                aria-label="Case study sections"
                className="sticky top-28 border-y border-white/10 py-5"
              >
                <h2 className="mb-4 font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/70">
                  On this page
                </h2>
                <ul className="space-y-1">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="inline-flex min-h-11 items-center text-sm leading-snug text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </>
        )}
      </div>

      <nav
        aria-label="Project navigation"
        className="mt-20 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-2"
      >
        <div>
          {prevProject && (
            <Link href={`/work/${prevProject.slug}`} className="text-link text-link-back">
              <ArrowLeft size={16} strokeWidth={1.6} />
              <span>Previous: {prevProject.title}</span>
            </Link>
          )}
        </div>
        <div className="sm:flex sm:justify-end">
          {nextProject && (
            <Link href={`/work/${nextProject.slug}`} className="text-link">
              <span>Next: {nextProject.title}</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
