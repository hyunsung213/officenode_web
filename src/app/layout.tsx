import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://officenode-web.vercel.app";
const title = "AnchaeAI · 회사의 가장 안쪽에 두는 AI";
const description = "AnchaeAI는 추가 서버 없이, 자리를 비운 사무실 PC의 유휴 자원을 모아 회사 문서를 읽고 AI 답변을 만듭니다. 권한에 맞는 문서만 원문 근거와 함께 보여 주고, 사내망 밖으로는 내보내지 않습니다.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "AnchaeAI",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
