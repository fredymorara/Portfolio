// ─── Types ────────────────────────────────────────────────────────────────────

export interface ProjectLinks {
  live?: string;
  github?: string;
}

export type ProjectCategory = 'web' | 'ai' | 'cloud' | 'fullstack';

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  categories?: ProjectCategory[];
  stack: string[];
  date: string;
  featured: boolean;
  screenshot?: string;
  links: ProjectLinks;
  hasDocumentation?: boolean;
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export const projects: Project[] = [

  {
    id: '10',
    slug: 'novamart',
    title: 'NovaMart',
    subtitle: 'Multi-agent customer support system',
    description:
      'A capstone system for a fictional retailer, built with Amazon Bedrock AgentCore and Strands Agents. A routing agent delegates to specialists, policy retrievers run in parallel, and agents coordinate through versioned DynamoDB state.',
    category: 'ai',
    categories: ['ai', 'cloud'],
    stack: [
      'Amazon Bedrock AgentCore',
      'Strands Agents SDK',
      'Python',
      'Claude Haiku 4.5 and Sonnet 4.5',
      'Bedrock Guardrails',
      'Bedrock Knowledge Bases',
      'Amazon S3 Vectors',
      'Amazon DynamoDB',
      'CloudWatch',
      'AWS X-Ray',
    ],
    date: 'Oct 2026',
    featured: true,
    links: {},
    hasDocumentation: true,
  },

  {
    id: '1',
    slug: 'flic-movies',
    title: 'Flic Movies',
    subtitle: 'Full-stack movie streaming monorepo',
    description:
      'An ISR-optimized Next.js frontend and Express + TypeScript API monorepo for movie discovery, JWT-cookie authentication, profiles, watchlists, and comments, using Prisma with PostgreSQL and TMDB.',
    category: 'fullstack',
    stack: ['Next.js 16 App Router + ISR', 'Express', 'TypeScript', 'Tailwind CSS v4', 'Prisma ORM', 'PostgreSQL', 'TMDB API v3', 'Playwright'],
    date: 'Jan 15, 2026',
    featured: true,
    screenshot: '/images/projects/flic-movies.png',
    links: { live: 'https://flicmovies.me', github: 'https://github.com/fredymorara/movies' },
    hasDocumentation: true,
  },

  {
    id: '2',
    slug: 'wave-anime',
    title: 'Wave Anime',
    subtitle: 'Anime streaming and episode tracking app',
    description:
      'A web app for tracking and watching anime with cross-device sync, configurable intro and outro auto-skip, community threads, and an admin dashboard.',
    category: 'fullstack',
    stack: ['Next.js 15', 'React 19', 'Zustand', 'Tailwind CSS v4', 'Neon DB', 'Drizzle ORM', 'Node.js', 'Better Auth'],
    date: 'Jun 10, 2026 - Present',
    featured: true,
    screenshot: '/images/projects/wave-anime.png',
    links: { live: 'https://anime.flicmovies.me', github: 'https://github.com/fredymorara/wave' },
    hasDocumentation: true,
  },

  {
    id: '3',
    slug: 'hans-credit',
    title: 'HansCredit',
    subtitle: 'Loan application and tracking portal',
    description:
      'A web application where borrowers submit and track credit applications, built with Next.js, Tailwind CSS, and Nodemailer for email notifications.',
    category: 'web',
    stack: ['Next.js', 'JavaScript', 'Nodemailer', 'Tailwind CSS', 'Framer Motion'],
    date: 'Feb 10, 2026',
    featured: false,
    screenshot: '/images/projects/hanscredit.png',
    links: { live: 'https://hans-credit.vercel.app/', github: 'https://github.com/fredymorara/HansCredit' },
    hasDocumentation: true,
  },

  {
    id: '4',
    slug: 'aws-bedrock-assistant',
    title: 'AWS Bedrock Travel Assistant',
    subtitle: 'Autonomous AI travel assistant',
    description:
      'A multi-tool travel assistant built on AWS Bedrock AgentCore that queries weather and attraction data through MCP Gateways and Lambda functions.',
    category: 'cloud',
    categories: ['cloud', 'ai'],
    stack: ['AWS Bedrock', 'AWS Lambda', 'Python 3.12', 'MCP', 'Amazon Nova 2'],
    date: 'Aug 20, 2026',
    featured: true,
    screenshot: '/images/projects/travel-agent/bedrock-success.png',
    links: { github: 'https://github.com/fredymorara/AWS-Travel-Assistant' },
    hasDocumentation: true,
  },

  {
    id: '5',
    slug: 'smart-ai-library',
    title: 'Smart AI Library Assistant',
    subtitle: 'RAG-powered library search assistant',
    description:
      'A library discovery assistant built with a RAG pipeline, vector retrieval, Hugging Face inference, Clerk authentication, and a Supabase backend.',
    category: 'ai',
    stack: ['React', 'Next.js', 'JavaScript', 'RAG Pipeline', 'Vector Databases', 'Hugging Face API', 'Groq', 'Tailwind CSS', 'shadcn', 'Clerk', 'Supabase'],
    date: 'Dec 19, 2025',
    featured: true,
    screenshot: '/images/projects/library-assistant.png',
    links: { live: 'https://ai-library-update.vercel.app/', github: 'https://github.com/fredymorara/libra-front' },
    hasDocumentation: true,
  },

  {
    id: '6',
    slug: 'ai-spam-detector',
    title: 'AI Spam Message Detector',
    subtitle: 'SMS and text spam classifier',
    description:
      'A spam detection tool using a Linear SVM model trained on SMS data with Python, scikit-learn, NLTK, and Streamlit.',
    category: 'ai',
    stack: ['Python', 'scikit-learn', 'Streamlit', 'NLTK', 'Pandas', 'NumPy', 'Linear SVM'],
    date: 'Jul 20, 2025',
    featured: false,
    links: { live: 'https://aispamdetector.streamlit.app/', github: 'https://github.com/fredymorara/AI-Spam-Detector-App' },
    hasDocumentation: true,
  },

  {
    id: '7',
    slug: 'student-welfare-system',
    title: 'Student Welfare Management System',
    subtitle: 'University welfare and disbursement portal',
    description:
      'A full-stack platform for managing student welfare requests, built with React, Express, MongoDB, JWT auth, and M-Pesa Daraja payments.',
    category: 'fullstack',
    stack: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'M-Pesa Daraja API', 'Tailwind CSS'],
    date: 'Sep 20, 2025',
    featured: false,
    screenshot: '/images/projects/student-welfare.png',
    links: { live: 'https://kabarakstudentwelfare.netlify.app/', github: 'https://github.com/fredymorara/wms' },
    hasDocumentation: true,
  },
  {
    id: '8',
    slug: 'restaurant-agent',
    title: 'AWS Restaurant Agent',
    subtitle: 'ReAct restaurant recommendation agent',
    description:
      'An agent running a three-step ReAct loop on AWS Bedrock AgentCore, querying cuisine and availability Lambdas over an MCP Gateway.',
    category: 'cloud',
    categories: ['cloud', 'ai'],
    stack: ['AWS Bedrock', 'AWS Lambda', 'Python 3.14', 'MCP', 'Amazon Nova 2'],
    date: 'Aug 21, 2026',
    featured: false,
    links: { github: 'https://github.com/fredymorara/AWS-Restaurant-Recommendation-Agent' },
    hasDocumentation: true,
  },
  {
    id: '9',
    slug: 'programmatic-ai',
    title: 'Programmatic AI Orchestration',
    subtitle: 'Local Python Bedrock Converse agent',
    description:
      'An autonomous ReAct travel planner written in Python using the AWS Bedrock Converse API directly for fine-grained tool orchestration.',
    category: 'cloud',
    categories: ['cloud', 'ai'],
    stack: ['AWS Bedrock', 'Python 3.14', 'boto3', 'Amazon Nova 2', 'Converse API'],
    date: 'Aug 22, 2026',
    featured: false,
    links: { github: 'https://github.com/fredymorara/Programmatic-AI-Orchestration' },
    hasDocumentation: true,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const getFeaturedProjects = (): Project[] =>
  projects.filter((p) => p.featured);

export const getProjectCategories = (project: Project): ProjectCategory[] =>
  project.categories ?? [project.category];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getAllSlugs = (): string[] =>
  projects.map((p) => p.slug);
