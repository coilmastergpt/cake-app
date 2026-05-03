"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../lib/useLanguage";

export default function SettingsPage() {
  const router = useRouter();
  const { lang, toggleLang, t } = useLanguage();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("shopInfo");
    if (data) setForm(JSON.parse(data));
  }, []);

  const handleSave = () => {
    localStorage.setItem("shopInfo", JSON.stringify(form));
    setSaved(true);
    setTimeout(() => router.push("/"), 1000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-pink-500 text-white px-6 py-5 flex items-center gap-4">
        <button onClick={() => router.back()} className="text-white/80 hover:text-white">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold">⚙️ {t("가게 설정", "Shop Settings")}</h1>
        <button onClick={toggleLang}
          className="ml-auto bg-white/20 hover:bg-white/30 rounded-full px-3 py-1.5 text-sm font-bold transition-colors">
          {lang === "ko" ? "🇺🇸 EN" : "🇰🇷 한국어"}
        </button>
      </header>

      <main className="flex-1 p-6">
        <p className="text-gray-500 text-sm mb-6 bg-blue-50 border border-blue-200 rounded-xl p-3">
          💡 {t("한 번만 입력하면 전단지마다 자동으로 들어가요!", "Enter once — automatically applied to all flyers!")}
        </p>

        <div className="flex flex-col gap-5">
          <div>
            <label className="block text-gray-700 font-bold mb-2 text-lg">
              🏪 {t("상호명", "Shop Name")}
            </label>
            <input type="text"
              placeholder={t("예) 홍길동 떡케이크", "e.g. Happy Cake & Rice Cake")}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border-2 border-gray-200 rounded-2xl px-4 py-4 text-lg focus:border-pink-400 focus:outline-none" />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2 text-lg">
              📞 {t("전화번호", "Phone Number")}
            </label>
            <input type="tel"
              placeholder={t("예) 010-1234-5678", "e.g. 010-1234-5678")}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border-2 border-gray-200 rounded-2xl px-4 py-4 text-lg focus:border-pink-400 focus:outline-none" />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2 text-lg">
              📍 {t("주소", "Address")}
            </label>
            <textarea
              placeholder={t("예) 서울시 강남구 ...", "e.g. 123 Main St, Seoul...")}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              rows={3}
              className="w-full border-2 border-gray-200 rounded-2xl px-4 py-4 text-lg focus:border-pink-400 focus:outline-none resize-none" />
          </div>
        </div>

        <button onClick={handleSave}
          className="w-full mt-8 bg-pink-500 hover:bg-pink-600 text-white font-bold text-xl py-5 rounded-2xl shadow-lg active:scale-95 transition-all">
          {saved ? t("✅ 저장됐어요!", "✅ Saved!") : t("💾 저장하기", "💾 Save")}
        </button>
      </main>
    </div>
  );
}
