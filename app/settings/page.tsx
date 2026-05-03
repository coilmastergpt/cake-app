"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("shopInfo");
    if (data) setForm(JSON.parse(data));
  }, []);

  const handleSave = () => {
    localStorage.setItem("shopInfo", JSON.stringify(form));
    setSaved(true);
    setTimeout(() => {
      router.push("/");
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 헤더 */}
      <header className="bg-pink-500 text-white px-6 py-5 flex items-center gap-4">
        <button onClick={() => router.back()} className="text-white/80 hover:text-white">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold">⚙️ 가게 설정</h1>
      </header>

      <main className="flex-1 p-6">
        <p className="text-gray-500 text-sm mb-6 bg-blue-50 border border-blue-200 rounded-xl p-3">
          💡 한 번만 입력하면 전단지마다 자동으로 들어가요!
        </p>

        <div className="flex flex-col gap-5">
          {/* 상호명 */}
          <div>
            <label className="block text-gray-700 font-bold mb-2 text-lg">
              🏪 상호명
            </label>
            <input
              type="text"
              placeholder="예) 홍길동 떡케이크"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border-2 border-gray-200 rounded-2xl px-4 py-4 text-lg focus:border-pink-400 focus:outline-none"
            />
          </div>

          {/* 전화번호 */}
          <div>
            <label className="block text-gray-700 font-bold mb-2 text-lg">
              📞 전화번호
            </label>
            <input
              type="tel"
              placeholder="예) 010-1234-5678"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border-2 border-gray-200 rounded-2xl px-4 py-4 text-lg focus:border-pink-400 focus:outline-none"
            />
          </div>

          {/* 주소 */}
          <div>
            <label className="block text-gray-700 font-bold mb-2 text-lg">
              📍 주소
            </label>
            <textarea
              placeholder="예) 서울시 강남구 ..."
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              rows={3}
              className="w-full border-2 border-gray-200 rounded-2xl px-4 py-4 text-lg focus:border-pink-400 focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* 저장 버튼 */}
        <button
          onClick={handleSave}
          className="w-full mt-8 bg-pink-500 hover:bg-pink-600 text-white font-bold text-xl py-5 rounded-2xl shadow-lg active:scale-95 transition-all"
        >
          {saved ? "✅ 저장됐어요!" : "💾 저장하기"}
        </button>
      </main>
    </div>
  );
}
