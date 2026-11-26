import nextConfig from 'eslint-config-next';

const eslintConfig = [
  {
    ignores: ['.next/**', 'node_modules/**', 'dist/**', 'out/**', '*.config.*'],
  },
  ...nextConfig,
];

export default eslintConfig;
