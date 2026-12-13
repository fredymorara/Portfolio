import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Certificates | Verified Credentials',
  description:
    'Verified technical certificates across Microsoft Learn, DataCamp, Cisco Networking Academy, IBM SkillsBuild, and Codecademy.',
  alternates: {
    canonical: 'https://freddymorara.tech/certificates',
  },
  openGraph: {
    type: 'website',
    url: 'https://freddymorara.tech/certificates',
    title: 'Certificates | Verified Credentials | Fredrick M. Morara',
    description:
      'Verified technical certificates across Microsoft Learn, DataCamp, Cisco Networking Academy, IBM SkillsBuild, and Codecademy.',
    images: ['https://freddymorara.tech/opengraph-image.jpg'],
  },
};

export default function CertificatesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
