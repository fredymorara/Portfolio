import type { Metadata } from 'next';

const siteUrl = 'https://freddymorara.tech';
const siteTitle = 'Fredrick Momanyi Morara | Full-Stack & AI Developer';
const siteDescription =
  'Fredrick Momanyi Morara builds full-stack web applications and practical AI integrations with React, Next.js, Node.js, Python, and RAG pipelines. Open to junior and entry-level engineering roles.';

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Fredrick Momanyi Morara',
  },
  description: siteDescription,
  creator: 'Fredrick Momanyi Morara',
  publisher: 'Fredrick Momanyi Morara',
  alternates: {
    canonical: siteUrl,
  },
  keywords: [
    'Fredrick Momanyi Morara',
    'Fredrick Morara',
    'Freddy Morara',
    'Fred Momanyi',
    'Software Engineer',
    'Software Developer',
    'AI Engineer',
    'Associate AI Engineer',
    'Machine Learning',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Next.js 16 Developer',
    'React Developer',
    'Express Developer',
    'Python Developer',
    'RAG Pipelines',
    'Agentic AI',
    'Kenya',
    'Portfolio',
    'JavaScript',
    'TypeScript',
    'ReactJS',
    'Next.js',
    'Tailwind CSS v4',
    'Node.js',
    'Express',
    'Prisma ORM',
    'Drizzle ORM',
    'Supabase',
    'Swagger',
    'OpenAI API',
    'LangChain',
    'AWS Cloud',
    'Amazon Web Services',
    'AWS Bedrock',
    'Microsoft Azure',
    'Microsoft Foundry',
    'Microsoft Agent Framework',
    'Azure AI',
    'MCP (Model Context Protocol)',
    'SQL',
    'PostgreSQL',
    'MongoDB',
    'Hire Software Engineer Kenya',
    'Freelance AI Engineer',
    'Hire React Developer Kenya',
    'Hire Next.js Developer',
    'Remote Software Engineer Kenya',
    'Hire Full-Stack Engineer',
    'Hire Python AI Developer',
    'Freelance Web Developer Kenya',
    'Cisco Certified Developer',
    'DataCamp Certified AI Engineer',
    'Microsoft Azure Certified',
    'Kenya Software Developer for Hire',
  ],
  // Plain browser favicons only: no manifest, install icons or app metadata.
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: ['/favicon.ico'],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Fredrick Momanyi Morara Portfolio',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/opengraph-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Fredrick Momanyi Morara | Software & AI Engineer Portfolio',
        type: 'image/jpeg',
      },
      {
        url: `${siteUrl}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: 'Fredrick Momanyi Morara | Software & AI Engineer Portfolio',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}/opengraph-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'BIvvm8Lv9w341qzRGyJqif2MTT1yafymfmV7uTdakXk',
  },
};

export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // ── WebSite ──
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      publisher: { '@id': `${siteUrl}/#person` },
      inLanguage: 'en-US',
    },

    // ── ProfilePage (wraps the main page as a resume/profile) ──
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#webpage`,
      url: siteUrl,
      name: siteTitle,
      isPartOf: { '@id': `${siteUrl}/#website` },
      mainEntity: { '@id': `${siteUrl}/#person` },
      description: siteDescription,
      inLanguage: 'en-US',
      datePublished: '2024-09-01',
      dateModified: '2026-09-06',
    },

    // ── Person (Full CV / Resume) ──
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Fredrick Momanyi Morara',
      givenName: 'Fredrick',
      familyName: 'Morara',
      additionalName: 'Momanyi',
      url: siteUrl,
      image: `${siteUrl}/opengraph-image.jpg`,
      jobTitle: 'Full-Stack Developer & AI Engineer',
      description: siteDescription,
      email: 'momanyifredm@gmail.com',
      nationality: { '@type': 'Country', name: 'Kenya' },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'KE',
        addressLocality: 'Kenya',
      },

      // ── Social Profiles ──
      sameAs: [
        'https://www.linkedin.com/in/freddymorara/',
        'https://github.com/fredymorara',
        'https://medium.com/@freddymorara',
        'https://wellfound.com/u/fredrick-momanyi-morara',
      ],

      // ── Current Occupation ──
      hasOccupation: {
        '@type': 'Occupation',
        name: 'Full-Stack Developer & AI Engineer',
        description:
          'Specializes in scalable web applications with Next.js and Express, intelligent RAG pipelines, and modern AI integrations using AWS Bedrock and Microsoft Foundry.',
        skills:
          'TypeScript, Python, Next.js 16, React 19, Express, AWS Bedrock, Microsoft Foundry, Azure AI, MCP, Node.js, Tailwind CSS v4, Prisma, Drizzle, PostgreSQL, MongoDB, Supabase, Pinecone, OpenAI, LangChain, Docker, Neon, Better Auth',
        occupationLocation: {
          '@type': 'Country',
          name: 'Kenya',
        },
      },

      // ── Education ──
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Kabarak University',
        url: 'https://www.kabarak.ac.ke/',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'KE',
          addressRegion: 'Nakuru',
        },
      },

      // ── Skills (machine-readable list) ──
      knowsAbout: [
        'TypeScript', 'Next.js 16', 'React 19', 'Python 3', 'AWS Bedrock',
        'Microsoft Foundry', 'Azure AI', 'MCP', 'Node.js', 'Tailwind CSS v4', 'Swagger',
        'MS Agent Framework', 'PostgreSQL', 'MongoDB', 'Pinecone', 'OpenAI API', 'LangChain',
        'RAG Pipelines', 'JavaScript', 'Express', 'SQL', 'Git', 'GitHub',
        'Drizzle ORM', 'Prisma ORM', 'Supabase', 'Better Auth', 'Docker', 'Neon Serverless Postgres',
        'Zustand', 'Framer Motion', 'GraphQL', 'Vercel', 'A2A',
      ],

      // ── Certifications (EducationalOccupationalCredential) ──
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Extract insights from visual data on Azure',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Microsoft Learn' },
          dateCreated: '2026',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Develop computer vision solutions with Microsoft Foundry',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Microsoft Learn' },
          dateCreated: '2026',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Develop natural language solutions in Azure',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Microsoft Learn' },
          dateCreated: '2026',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Develop AI agents on Azure',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Microsoft Learn' },
          dateCreated: '2026',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Associate AI Engineer for Developers',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'DataCamp' },
          dateCreated: '2026',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Developing AI Applications',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'DataCamp' },
          dateCreated: '2026',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Microsoft Azure Fundamentals (AZ-900)',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'DataCamp' },
          dateCreated: '2026',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Artificial Intelligence Fundamentals',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'DataCamp' },
          dateCreated: '2026',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Linux Unhatched',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Cisco Networking Academy' },
          dateCreated: '2026',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'JavaScript Essentials 1',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Cisco Networking Academy' },
          dateCreated: '2024',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'JavaScript Essentials 2',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Cisco Networking Academy' },
          dateCreated: '2024',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Web Development Fundamentals',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'IBM SkillsBuild' },
          dateCreated: '2024',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Learn React',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Codecademy' },
          dateCreated: '2024',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Develop generative AI apps in Azure',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Microsoft Learn' },
          dateCreated: '2026',
        },
      ],

      // ── Portfolio Projects (CreativeWork) ──
      mainEntityOfPage: { '@id': `${siteUrl}/#webpage` },
    },

    {
      '@type': 'SoftwareApplication',
      name: 'Flic Movies',
      description:
        'An ISR-optimized Next.js streaming frontend and Express + TypeScript API monorepo using TMDB, Prisma, and PostgreSQL for movie discovery, authentication, watchlists, and comments.',
      url: 'https://flicmovies.me',
      applicationCategory: 'EntertainmentApplication',
      operatingSystem: 'Web',
      author: { '@id': `${siteUrl}/#person` },
      datePublished: '2026-01-15',
      codeRepository: 'https://github.com/fredymorara/movies',
      programmingLanguage: [
        'Next.js 16',
        'Express',
        'TypeScript',
        'Tailwind CSS v4',
        'Prisma ORM',
        'PostgreSQL',
        'TMDB API v3',
        'Playwright',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Wave Anime',
      description:
        'A modern web application for tracking and watching anime. Features cross-device sync, auto-skip, community features, and a cyberpunk admin dashboard.',
      url: 'https://anime.flicmovies.me',
      applicationCategory: 'EntertainmentApplication',
      operatingSystem: 'Web',
      author: { '@id': `${siteUrl}/#person` },
      datePublished: '2026-06-10',
      codeRepository: 'https://github.com/fredymorara/wave',
      programmingLanguage: [
        'Next.js 15',
        'React 19',
        'Zustand',
        'Tailwind CSS v4',
        'Neon Serverless DB',
        'Drizzle ORM',
        'Node.js',
        'Better Auth',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Autonomous AWS Bedrock Travel Agent',
      description:
        'An AI-powered travel agent utilizing AWS Bedrock for advanced reasoning, connected to live external APIs via MCP Gateways.',
      url: `${siteUrl}/work/aws-bedrock-assistant`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      author: { '@id': `${siteUrl}/#person` },
      datePublished: '2026-02-15',
      programmingLanguage: ['AWS Bedrock', 'MCP Gateways', 'TypeScript', 'Node.js', 'Next.js 15'],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'NovaMart: Multi-Agent Customer Support System',
      description:
        'A Future AWS Agent Engineer capstone using Strands Agents and Amazon Bedrock AgentCore to route support requests, retrieve policies in parallel, and coordinate specialist agents through shared DynamoDB state.',
      url: `${siteUrl}/work/novamart`,
      applicationCategory: 'BusinessApplication',
      author: { '@id': `${siteUrl}/#person` },
      programmingLanguage: ['Python'],
      softwareRequirements: [
        'Amazon Bedrock AgentCore',
        'Strands Agents SDK',
        'Claude Haiku 4.5 and Sonnet 4.5',
        'Amazon Bedrock Guardrails',
        'Amazon Bedrock Knowledge Bases',
        'Amazon S3 Vectors',
        'Amazon DynamoDB',
        'Amazon CloudWatch',
        'AWS X-Ray',
      ],
    },

    // ── Skills ItemList (machine-readable skill inventory) ──
    {
      '@type': 'ItemList',
      '@id': `${siteUrl}/#skills`,
      name: 'Technical Skills',
      description: 'Technical skills and competencies of Fredrick Momanyi Morara',
      itemListElement: [
        'TypeScript', 'Next.js 16', 'React 19', 'Python 3', 'AWS Bedrock',
        'Microsoft Foundry', 'Azure AI', 'MCP', 'Node.js', 'Tailwind CSS v4', 'Swagger',
        'MS Agent Framework', 'PostgreSQL', 'MongoDB', 'Pinecone', 'OpenAI API', 'LangChain',
        'RAG Pipelines', 'JavaScript', 'Express', 'SQL', 'Git', 'GitHub',
        'Drizzle ORM', 'Prisma ORM', 'Supabase', 'Better Auth', 'Docker', 'Neon',
        'Zustand', 'Framer Motion', 'GraphQL', 'Vercel',
      ].map((skill, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: skill,
      })),
    },
  ],
};
