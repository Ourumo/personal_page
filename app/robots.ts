import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/* /robots.txt. 모든 검색엔진에 전체 페이지를 열고 sitemap 위치를 알린다 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
