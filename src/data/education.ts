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

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  status: 'in-progress' | 'completed';
  description: string;
  href?: string;
  hrefLabel?: string;
}

export const experience: ExperienceItem[] = [
  {
    id: 'flyrank-ai',
    role: 'Backend AI Engineer Intern',
    company: 'FlyRank AI',
    period: 'Jul 2026 - Present',
    status: 'in-progress',
    description:
      'Mentorship-driven backend AI engineering internship focused on building agent workflows, model integrations, and backend services with senior engineering review.',
  },
  {
    id: 'benir-houlder',
    role: 'Software Developer Intern',
    company: 'Benir Houlder Ltd',
    period: 'Jan 2026 - Mar 2026',
    status: 'completed',
    description:
      'Industrial attachment where I designed, built, and deployed the customer-facing web application and loan intake portal for HansCredit.',
    href: '/work/hans-credit',
    hrefLabel: 'View HansCredit case study',
  },
];

export const education: EducationItem[] = [
  {
    id: 'bsc-information-technology',
    title: 'BSc in Information Technology',
    issuer: 'Kabarak University',
    period: 'Expected 18 Dec 2026',
    status: 'in-progress',
    kind: 'degree',
    description:
      'Undergraduate degree in Information Technology. Coursework completed, awaiting graduation on 18 December 2026.',
  },
  {
    id: 'future-aws-agent-engineer',
    title: 'Future AWS Agent Engineer',
    issuer: 'Udacity',
    period: 'Completed',
    status: 'completed',
    kind: 'nanodegree',
    description:
      'Nanodegree covering autonomous agent orchestration, MCP gateways, and tool-use architectures on AWS Bedrock.',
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
    description:
      'Nine-course developer track covering the OpenAI API, prompt engineering, embeddings, Pinecone, LangChain, and LLMOps.',
    href: '/certificates/ai-datacamp',
  },
];
