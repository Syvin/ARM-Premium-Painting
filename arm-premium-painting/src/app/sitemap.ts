import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { serviceSlugs } from '@/data/services';
import { areaSlugs } from '@/data/areas';
import { posts } from '@/data/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string) => `${site.url}${path}`;

  const staticPages: MetadataRoute.Sitemap = [
    { url: u('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: u('/our-services'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: u('/service-areas'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: u('/contact-us'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: u('/gallery'), lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: u('/reviews'), lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: u('/promotions'), lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: u('/warranty'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: u('/our-process'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: u('/about'), lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: u('/news-updates'), lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: u('/privacy-policy'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];

  const servicePages: MetadataRoute.Sitemap = serviceSlugs.map((s) => ({
    url: u(`/${s}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const areaPages: MetadataRoute.Sitemap = areaSlugs.map((s) => ({
    url: u(`/${s}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: u(`/news-updates/${p.slug}`),
    lastModified: new Date(`${p.updated}T12:00:00Z`),
    changeFrequency: 'yearly',
    priority: 0.6,
  }));

  return [...staticPages, ...servicePages, ...areaPages, ...postPages];
}
