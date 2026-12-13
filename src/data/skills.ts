export interface Capability {
  id: string;
  title: string;
  description: string;
}

export interface ToolGroup {
  category: string;
  items: string[];
}

export const capabilities: Capability[] = [
  {
    id: 'full-stack',
    title: 'Full-Stack',
    description:
      'I build web applications end to end, pairing React and Next.js interfaces with Node.js, NestJS, or Python APIs, relational databases, auth, and production deployments.',
  },
  {
    id: 'applied-ai',
    title: 'Applied AI',
    description:
      'I wire LLMs, RAG retrieval pipelines, vector stores, and tool-calling agents directly into application workflows so users get grounded, verifiable answers.',
  },
  {
    id: 'ownership',
    title: 'Ownership',
    description:
      'I work through unfamiliar infrastructure and API changes independently, read the logs, verify assumptions against real endpoints, and ship working fixes.',
  },
];

export const toolGroups: ToolGroup[] = [
  {
    category: 'Frontend',
    items: [
      'TypeScript',
      'JavaScript',
      'React 19',
      'Next.js 16',
      'Tailwind CSS v4',
      'Zustand',
      'Framer Motion',
    ],
  },
  {
    category: 'Backend & Data',
    items: [
      'Node.js',
      'NestJS',
      'Express',
      'PostgreSQL',
      'MongoDB',
      'Prisma ORM',
      'Drizzle ORM',
      'Supabase',
      'Swagger',
    ],
  },
  {
    category: 'AI & Cloud',
    items: [
      'Python 3',
      'AWS Bedrock',
      'AWS Lambda',
      'Microsoft Foundry',
      'Azure AI',
      'MCP',
      'OpenAI API',
      'LangChain',
      'Pinecone',
      'RAG Pipelines',
    ],
  },
  {
    category: 'Workflow',
    items: ['SQL', 'Git', 'GitHub', 'Docker', 'Vercel'],
  },
];
