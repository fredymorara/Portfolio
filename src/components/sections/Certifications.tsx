'use client';

import { memo } from 'react';
import { certifications, getFeaturedCertifications } from '@/data/certifications';
import SectionHeader from '@/components/ui/SectionHeader';
import CertificationRow from '@/components/ui/CertificationRow';

const Certifications = memo(function Certifications() {
  const preview = getFeaturedCertifications();

  return (
    <section
      className="relative bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="certifications"
      aria-label="Certificates"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <SectionHeader
          title="Certificates"
          description="Verified coursework across AI engineering, Microsoft Azure, cloud infrastructure, and full-stack development."
          action={{
            label: `All ${certifications.length} certificates`,
            href: '/certificates',
          }}
          headlineClassName="text-4xl font-medium tracking-[-0.05em] text-white md:text-7xl"
        />

        <div className="border-t border-white/10">
          {preview.map((cert, index) => (
            <CertificationRow key={cert.id} cert={cert} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
});

export default Certifications;
