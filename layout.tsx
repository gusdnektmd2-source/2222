import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "테스트연구소 | 재미있는 심리·능력 테스트",
    template: "%s | 테스트연구소"
  },
  description: "사투리 능력고사, 꼰대력 테스트, 연애 유형 테스트 등 재미있는 테스트를 즐겨보세요.",
  openGraph: {
    title: "테스트연구소",
    description: "재미로 시작해서, 나를 발견하다.",
    type: "website",
    locale: "ko_KR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
