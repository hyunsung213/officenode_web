import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://officenode-web.vercel.app";
const title = "OfficeNode AI | 추가 서버 없이, 우리 사무실에 로컬 AI";
const description = "지금 쓰는 사무실 PC에 온프레미스 AI를 구축하세요. OfficeNode AI가 사내망 안에서 권한에 맞는 문서를 검색하고, 답변과 원문 근거를 함께 보여줍니다.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "OfficeNode AI",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#e2f2ff",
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
