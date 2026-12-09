import { site } from '@/lib/site';
export default function sitemap() {
  return ['', '/about', '/services', '/solutions', '/portfolio', '/industries', '/team', '/contact'].map((p) => ({ url: `${site.url}${p}`, changeFrequency: 'monthly', priority: p ? 0.7 : 1 }));
}
