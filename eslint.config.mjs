import nextConfig from 'eslint-config-next';

const eslintConfig = [
  ...nextConfig,
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'dist/**',
      'public/**',
      '.agent/**',
      '.agents/**',
      '.github/**',
      '.impeccable/**',
      '.opencode/**',
    ],
  },
];

export default eslintConfig;
