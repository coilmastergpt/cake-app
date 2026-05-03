import type { Metadata } from "next";
import { Noto_Serif_KR, Nanum_Myeongjo } from "next/font/google";
import "./globals.css";

const notoSerifKR = Noto_Serif_KR({
  weight: ["400", "700", "900"],
  variable: "--font-noto-serif-kr",
  display: "swap",
  preload: false,
});

const nanumMyeongjo = Nanum_Myeongjo({
  weight: ["400", "700", "800"],
  variable: "--font-nanum-myeongjo",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "케이크 홍보 도우미",
  description: "전단지와 스티커를 쉽게 만들어보세요",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`h-full ${notoSerifKR.variable} ${nanumMyeongjo.variable}`}>
      <body className="bg-pink-50 min-h-full">
        <div className="max-w-md md:max-w-6xl mx-auto min-h-screen bg-white shadow-xl">
          {children}
        </div>
      </body>
    </html>
  );
}
