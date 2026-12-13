'use client';

import { education } from '@/data/education';
import EducationList from './EducationList';
import SectionHeader from '@/components/ui/SectionHeader';

const Education = () => {
  const primaryEducation = education.slice(0, 3);

  return (
    <section
      className="relative bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="education"
      aria-label="Education"
    >
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <SectionHeader
          sticky
          title="Education"
          description="University degree alongside focused cloud and AI engineering programs."
          action={{ label: 'Experience & education', href: '/education' }}
        />

        <EducationList items={primaryEducation} />
      </div>
    </section>
  );
};

export default Education;
