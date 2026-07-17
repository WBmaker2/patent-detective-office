import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "특허 탐정사무소 | 가상 발명품 비교 연구실",
  description:
    "초등 5~6학년 학생이 가상 발명품의 공통점과 차이점, 비교 자료의 범위를 근거와 함께 기록하는 교육용 웹앱",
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
