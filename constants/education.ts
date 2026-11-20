export type EducationKind = 'degree' | 'nanodegree' | 'scholarship' | 'certificate';

export interface EducationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  status: 'in-progress' | 'completed';
  kind: EducationKind;
  description: string;
  href?: string;
}

export const education: EducationItem[] = [
  {
    id: 'bsc-information-technology',
    title: 'BSc in Information Technology',
    issuer: 'Kabarak University',
    period: 'Expected 18 Dec 2026',
    status: 'in-progress',
    kind: 'degree',
    description:
      'Undergraduate degree in information technology. Awaiting graduation on 18 December 2026.',
  },
  {
    id: 'future-aws-agent-engineer',
    title: 'Future AWS Agent Engineer',
    issuer: 'Udacity',
    period: 'Completed',
    status: 'completed',
    kind: 'nanodegree',
    description: 'Udacity nanodegree focused on agent engineering on AWS.',
  },
  {
    id: 'aws-ai-ml-scholars',
    title: 'AWS AI & ML Scholars',
    issuer: 'AWS',
    period: '2024',
    status: 'completed',
    kind: 'scholarship',
    description: 'AWS scholarship program delivered with Udacity.',
  },
  {
    id: 'datacamp-ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'DataCamp',
    period: '15 May 2026',
    status: 'completed',
    kind: 'certificate',
    description: 'AI fundamentals skill certification from DataCamp.',
    href: '/certificates/ai-fundamentals-datacamp',
  },
  {
    id: 'datacamp-associate-ai-engineer',
    title: 'Associate AI Engineer for Developers',
    issuer: 'DataCamp',
    period: '14 Sep 2026',
    status: 'completed',
    kind: 'certificate',
    description: 'Developer-track AI engineering certification from DataCamp.',
    href: '/certificates/ai-datacamp',
  },
];
