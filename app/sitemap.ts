import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/* /sitemap.xml. 지금은 첫 페이지 하나뿐이다.
   정적 빌드라 lastModified 는 배포(빌드) 시각이 된다 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
    },
  ];
}
