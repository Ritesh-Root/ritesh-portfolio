import type { MetadataRoute } from 'next';
import { RESEARCH } from '@/lib/constants/research';
import { SITE_CONFIG } from '@/lib/constants/siteConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const apps = [
    '/apps/canegrade-ai',
    '/apps/smartshield-ai',
    '/apps/ai-finance-copilot',
    '/apps/self-heal-runtime',
  ];
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/research`, changeFrequency: 'weekly', priority: 0.9 },
    ...RESEARCH.flatMap(paper => [
      {
        url: `${base}/research/${paper.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      },
      {
        url: `${base}/research/${paper.slug}.pdf`,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      },
    ]),
    ...apps.map(path => ({
      url: `${base}${path}`,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ];
}
