"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "./lib/useLanguage";

export default function Home() {
  const [shopName, setShopName] = useState("");
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const saved = localStorage.getItem("shopInfo");
    if (saved) {
      const info = JSON.parse(saved);
      setShopName(info.name || "");
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 헤더 */}
      <header className="bg-pink-500 text-white px-6 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">🎂 {t("홍보 도우미", "Marketing Helper")}</h1>
          {shopName && (
            <p className="text-pink-100 text-sm mt-0.5">{shopName}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {/* 언어 전환 버튼 */}
          <button
            onClick={toggleLang}
            className="bg-white/20 hover:bg-white/30 rounded-full px-3 py-1.5 text-sm font-bold transition-colors"
            aria-label="Toggle language"
          >
            {lang === "ko" ? "🇺🇸 EN" : "🇰🇷 한국어"}
          </button>
          <Link
            href="/settings"
            className="bg-white/20 hover:bg-white/30 rounded-full p-2.5 transition-colors"
            aria-label={t("설정", "Settings")}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </Link>
        </div>
      </header>

      {/* 메인 */}
      <main className="flex-1 p-6">
        {!shopName && (
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-4 text-center mb-5">
            <p className="text-yellow-700 font-bold text-lg">
              👆 {t("먼저 설정이 필요해요!", "Setup required first!")}
            </p>
            <Link href="/settings" className="text-yellow-600 underline text-sm mt-1 block">
              {t("오른쪽 위 ⚙️ 버튼을 눌러서 가게 정보를 입력해주세요", "Tap the ⚙️ button above to enter your shop info")}
            </Link>
          </div>
        )}

        <p className="text-center text-gray-400 text-sm mb-5">
          {t("무엇을 만들까요?", "What would you like to make?")}
        </p>

        <div className="flex flex-col md:flex-row gap-5">
          {/* 전단지 버튼 */}
          <Link href="/flyer" className="block md:flex-1">
            <div className="bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl p-8 md:p-12 text-white text-center shadow-lg active:scale-95 transition-transform cursor-pointer h-full">
              <div className="text-6xl mb-3">🧾</div>
              <h2 className="text-2xl font-bold mb-2">{t("전단지 만들기", "Make a Flyer")}</h2>
              <p className="text-pink-100">{t("상품 사진 한 장이면 끝!", "Just one product photo!")}</p>
            </div>
          </Link>

          {/* 스티커 버튼 */}
          <Link href="/sticker" className="block md:flex-1">
            <div className="bg-gradient-to-br from-purple-400 to-indigo-500 rounded-3xl p-8 md:p-12 text-white text-center shadow-lg active:scale-95 transition-transform cursor-pointer h-full">
              <div className="text-6xl mb-3">🎀</div>
              <h2 className="text-2xl font-bold mb-2">{t("스티커 만들기", "Make Stickers")}</h2>
              <p className="text-purple-100">{t("백일·돌·환갑 선물 스티커!", "Gift stickers for every occasion!")}</p>
            </div>
          </Link>
        </div>
      </main>

      <footer className="text-center text-gray-300 text-xs py-4 pb-8">
        {t("사진 1장으로 쉽게 만들어요 ✨", "Create beautifully with just one photo ✨")}
      </footer>
    </div>
  );
}
