import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://patent-detective-office.wbmaker.chatgpt.site"),
  title: "특허 탐정사무소 | 가상 발명품 비교 연구실",
  description:
    "초등 3~4학년 학생이 가상 발명품의 같은 점과 다른 점을 쉬운 말과 근거로 찾는 교육용 웹앱",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "특허 탐정사무소",
    description: "가상 발명품의 부품과 쓰는 방법을 비교하며 근거를 찾는 초등 3~4학년 교육용 웹앱",
    images: [{ url: "/og.png", width: 1200, height: 675, alt: "특허 탐정사무소 가상 발명품 비교 연구실" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "특허 탐정사무소",
    description: "가상 발명품의 부품과 쓰는 방법을 비교하며 근거를 찾는 초등 3~4학년 교육용 웹앱",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
