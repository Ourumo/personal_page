import type { Metadata } from 'next';
import { Geist_Mono } from 'next/font/google';
/* Pretendard 를 글자 범위별 조각으로 나눈 CSS. 화면에 쓰인 글자가 든 조각만 받는다.
   글꼴 이름은 'Pretendard Variable' 이고 globals.css 의 --font-sans 가 가리킨다 */
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/lib/site';

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  /* og:url, canonical 처럼 절대 주소가 필요한 값을 '/' 같은 상대 경로로 쓸 수 있게 한다 */
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | 이규태',
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  /* Google Search Console 소유권 확인 코드. 공개되는 값이고, 지우면 확인이 풀린다 */
  verification: {
    google: 'Xum3qYTvVpRSKgz0Ew2iPIgkl69BInAiEA1aIOURnvQ',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='ko'
      className={`${geistMono.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col'>{children}</body>
    </html>
  );
}
