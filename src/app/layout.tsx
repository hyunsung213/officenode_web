import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://officenode-web.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "OfficeNode AI | 외부 유출 0% · 유휴 PC 분산 사내 문서 AI",
    template: "%s | OfficeNode AI",
  },
  description:
    "외부 클라우드 전송 0 Byte, 추가 GPU 서버 없이 기존 사내 PC 유휴 자원으로 HWP·PDF·엑셀·DRM 문서를 색인하고 부서·직급 권한 안에서 원문 형광펜 근거와 함께 1초 안에 답하는 폐쇄망 사내 문서 AI.",
  keywords: [
    "OfficeNode AI",
    "사내 문서 AI",
    "폐쇄망 AI",
    "온프레미스 RAG",
    "중소기업 AI 검색",
    "HWP 문서 검색",
    "사내 권한 검색",
    "로컬 LLM",
    "유휴 PC 분산 처리",
  ],
  authors: [{ name: "OfficeNode AI", url: SITE_URL }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: "OfficeNode AI",
    title: "OfficeNode AI — 외부 유출 0%, 추가 서버 0원 사내 문서 AI",
    description:
      "502.91GB · 4,422만 벡터 실증 완료. 기존 NAS와 사내 폴더를 유휴 PC로 분산 색인하고, 부서·직급 권한 내에서 원문 형광펜 근거와 함께 즉시 답합니다.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OfficeNode AI — 외부 유출 0%, 추가 서버 0원 사내 문서 AI",
    description:
      "폐쇄망 HWP·PDF·엑셀·DRM 사내 문서 검색 AI. 10명 동시접속 0.80초, 업무 시 0.25초 즉시 양보, 권한 유출 0건 실증.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="antialiased selection:bg-[#FEF08A] selection:text-[#14171A]">
        {children}
      </body>
    </html>
  );
}
