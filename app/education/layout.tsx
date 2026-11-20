import type { Metadata } from 'next';

const description =
  'Education of Fredrick Momanyi Morara: BSc in Information Technology at Kabarak University, the Future AWS Agent Engineer Udacity nanodegree, AWS AI & ML Scholars, and DataCamp AI certifications.';

export const metadata: Metadata = {
  title: 'Education',
  description,
  alternates: {
    canonical: 'https://freddymorara.tech/education',
  },
  openGraph: {
    type: 'website',
    url: 'https://freddymorara.tech/education',
    title: 'Education | Fredrick M. Morara',
    description,
    images: ['https://freddymorara.tech/opengraph-image.jpg'],
  },
};

export default function EducationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
