/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Leva o script do Cron Job junto no pacote publicado
  outputFileTracingIncludes: { '/api/cron/sync-playlist': ['./scripts/cron.js'] },
  images: {
    // Mitigação GHSA-2xp9-vwfh-vxw4: garantir que image/avif NÃO seja utilizado
    formats: ['image/webp'],
    // Mitigação GHSA-2464-fhr4-w9xw: garantir que dangerouslyAllowSVG permaneça desativado
    dangerouslyAllowSVG: false,
  },
};

module.exports = nextConfig;
