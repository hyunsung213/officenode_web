import type { Metadata, Viewport } from "next";
import { Noto_Serif_KR } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

const serif = Noto_Serif_KR({ weight: ["700"], display: "swap", preload: false, variable: "--font-serif" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://officenode-web.vercel.app";
const title = "안채 anchaeai | 회사의 가장 안쪽에 두는 AI";
const description = "추가 서버 없이 늘 켜 두는 사무실 PC 한 대에 설치하는 온프레미스 AI. 회사 문서는 사내망 밖으로 나가지 않고, 권한에 맞는 문서만 찾아 원문 근거와 함께 답합니다.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "안채 anchaeai",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f4eee2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={serif.variable}>
      <body>{children}</body>
    </html>
  );
}
