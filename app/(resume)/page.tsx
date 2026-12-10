import Introduce from "@/components/resume/Introduce";
import Projects from "@/components/resume/Projects";
import Skills from "@/components/resume/Skills";
import { GITHUB_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/* 검색엔진이 이 페이지를 "이규태라는 사람의 포트폴리오 사이트"로 읽도록 남기는 구조화 데이터(schema.org) */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "ko-KR",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "이규태",
      jobTitle: "Frontend Developer",
      url: SITE_URL,
      sameAs: [GITHUB_URL],
      knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
    },
  ],
};

export default function Resume() {
  return (
    <main className="bg-bg pb-12 sm:pb-16">
      {/* JSON.stringify 는 문자열 속 HTML 을 막지 않으므로 < 를 유니코드로 바꿔 script 태그가 중간에 닫히지 않게 한다 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* section 1 - 자기소개 */}
      <Introduce />

      {/* section 2 - 기술 스택 */}
      <Skills />

      {/* section 3 - 프로젝트 */}
      <Projects />
    </main>
  );
}
