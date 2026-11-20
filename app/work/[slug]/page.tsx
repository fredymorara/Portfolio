import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Metadata } from 'next';
import { getProjectBySlug, getAllSlugs } from '@/constants/projects';

// Pre-render all slugs at build time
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
  const title = `${project.title} – ${project.subtitle} | Case Study`;
  const description = `${project.description} Detailed technical case study by Fredrick Momanyi Morara covering architecture, stack (${project.stack.slice(0, 5).join(', ')}), and implementation.`;
  const imageUrl = project.screenshot ? `${siteUrl}${project.screenshot}` : `${siteUrl}/opengraph-image.jpg`;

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
      'Fredrick Morara',
      'Freddy Morara',
      'Technical Case Study',
      'Next.js Portfolio',
      'Hire Software Engineer',
      project.category,
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title: `${project.title} – ${project.subtitle}`,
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
      title: `${project.title} – ${project.subtitle}`,
      description,
      images: [imageUrl],
    },
  };
}

// MDX prose styling, scoped inside the article
const mdxComponents = {};

export default async function ProjectDocPage({
  params,
}: Readonly<{
  params: Promise<{ slug: string }>;
}>) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  // Try to load MDX file
  const filePath = path.join(process.cwd(), 'content', 'projects', `${slug}.mdx`);
  const hasMdx = fs.existsSync(filePath);

  let mdxContent: string | null = null;
  if (hasMdx) {
    const raw = fs.readFileSync(filePath, 'utf8');
    const { content } = matter(raw);
    mdxContent = content;
  }

  const siteUrl = 'https://freddymorara.tech';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['TechArticle', 'SoftwareApplication'],
        '@id': `${siteUrl}/work/${slug}#article`,
        headline: `${project.title} – ${project.subtitle}`,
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
        image: project.screenshot ? `${siteUrl}${project.screenshot}` : `${siteUrl}/opengraph-image.jpg`,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/work/${slug}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Work',
            item: `${siteUrl}/work`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: `${siteUrl}/work/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen mx-auto w-full max-w-[1400px] px-6 pb-16 pt-28 text-white md:px-12 md:pb-24 md:pt-36 xl:px-20">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="w-full">
        {/* Back nav */}
        <Link href="/work" className="text-link mb-12 md:mb-16">
          <span>Back to Projects</span>
          <ArrowLeft size={16} strokeWidth={1.6} />
        </Link>

        {/* Project header */}
        <header className="mb-16 pb-12 border-b border-white/10">
          <div className="mb-4">
            <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60">
              {project.date}
            </span>
          </div>
          <h1 className="mb-4 text-5xl font-medium tracking-[-0.05em] text-white md:text-7xl">
            {project.title}
          </h1>
          <p className="mb-10 text-lg leading-relaxed text-white/60 text-pretty">{project.subtitle}</p>

          {/* Stack — a prose list in Outfit, not a stretched Silkscreen label. */}
          <p className="mb-10 text-sm leading-relaxed text-white/60 text-pretty">
            {project.stack.join(' · ')}
          </p>

          {/* Links row */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {project.links.live && (
              <Link
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>View live</span>
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </Link>
            )}
            {project.links.github && (
              <Link
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>GitHub</span>
                <Github size={16} strokeWidth={1.6} />
              </Link>
            )}
          </div>
        </header>

        {/* MDX documentation */}
        {mdxContent ? (
          <article className="border-t border-white/10 pt-12 prose prose-invert prose-lg max-w-[70ch]
            prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-white prose-headings:text-balance
            prose-p:text-white/60 prose-p:leading-relaxed prose-p:text-pretty
            prose-blockquote:font-Outfit prose-blockquote:not-italic prose-blockquote:border-l-accent-sunset-start prose-blockquote:text-white/60
            prose-a:text-accent-sunset-start prose-a:no-underline hover:prose-a:underline
            prose-strong:text-white prose-strong:font-medium
            prose-code:text-accent-sunset-start prose-code:before:content-none prose-code:after:content-none
            prose-ul:text-white/60 prose-li:marker:text-white/40 [&_li]:text-pretty">
            <MDXRemote source={mdxContent} components={mdxComponents} />
          </article>
        ) : (
          <div className="border-t border-white/10 py-12 text-center">
            <p className="mb-4 text-lg text-white/60">Documentation coming soon.</p>
            <p className="text-white/60">Check the GitHub repo or live link above in the meantime.</p>
          </div>
        )}

        {/* Footer nav */}
        <div className="mt-24 pt-12 border-t border-white/10">
          <Link href="/work" className="text-link">
            <span>Back to Projects</span>
            <ArrowLeft size={16} strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </div>
  );
}
