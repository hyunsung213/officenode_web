import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://officenode-web.vercel.app";
const title = "anchaeai | 회사의 가장 안쪽에 두는 로컬 AI";
const description = "지금 쓰는 사무실 PC에 온프레미스 AI를 구축하세요. anchaeai는 회사 문서를 사내망 밖으로 내보내지 않고, 권한에 맞는 문서만 검색해 답변과 원문 근거를 함께 보여줍니다.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "anchaeai",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#e4e9f6",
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
