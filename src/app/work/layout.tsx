import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Work | Projects & Case Studies',
  description:
    'Deployed AI applications, full-stack web apps, and backend services built by Fredrick Momanyi Morara.',
  alternates: {
    canonical: 'https://freddymorara.tech/work',
  },
  openGraph: {
    type: 'website',
    url: 'https://freddymorara.tech/work',
    title: 'Work | Projects & Case Studies | Fredrick M. Morara',
    description:
      'Deployed AI applications, full-stack web apps, and backend services built by Fredrick Momanyi Morara.',
    images: ['https://freddymorara.tech/opengraph-image.jpg'],
  },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
