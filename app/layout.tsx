import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://patent-detective-office.wbmaker.chatgpt.site"),
  title: "특허 탐정사무소 | 가상 발명품 비교 연구실",
  description:
    "초등 5~6학년 학생이 가상 발명품의 공통점과 차이점, 비교 자료의 범위를 근거와 함께 기록하는 교육용 웹앱",
  openGraph: {
    title: "특허 탐정사무소",
    description: "가상 발명품의 구조와 작동을 비교하며 근거를 찾는 초등 교육용 웹앱",
    images: [{ url: "/og.png", width: 1200, height: 675, alt: "특허 탐정사무소 가상 발명품 비교 연구실" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "특허 탐정사무소",
    description: "가상 발명품의 구조와 작동을 비교하며 근거를 찾는 초등 교육용 웹앱",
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
