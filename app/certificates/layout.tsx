import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Certificates – Continuous Learning',
  description:
    'Verified technical certificates and curriculum paths across Azure AI, Cisco Networking Academy, DataCamp, and IBM SkillsBuild by Fredrick Momanyi Morara.',
  alternates: {
    canonical: 'https://freddymorara.tech/certificates',
  },
  openGraph: {
    type: 'website',
    url: 'https://freddymorara.tech/certificates',
    title: 'Certificates – Continuous Learning | Fredrick M. Morara',
    description:
      'Verified technical certificates and curriculum paths across Azure AI, Cisco Networking Academy, DataCamp, and IBM SkillsBuild by Fredrick Momanyi Morara.',
    images: ['https://freddymorara.tech/opengraph-image.jpg'],
  },
};

export default function CertificatesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
