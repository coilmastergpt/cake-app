"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../lib/useLanguage";
import {
  PalaceRoofline, HanbokFigure, DetailedNorigae,
  DancheongBand, Peony, PlumBlossom, Chrysanthemum, LotusFrame, BogajiBg,
} from "../components/KoreanSVG";

interface ShopInfo { name: string; phone: string; address: string; }
interface TplProps {
  photos: string[]; shopInfo: ShopInfo;
  headline: string; message: string; price: string; kakao: string;
}

const FS = "var(--font-noto-serif-kr),'Apple SD Gothic Neo',serif";
const FM = "var(--font-nanum-myeongjo),'Apple SD Gothic Neo',serif";

const PhotoGrid = ({ photos, h1 = 280, h2 = 152, gap = 2 }: {
  photos: string[]; h1?: number; h2?: number; gap?: number;
}) => {
  if (!photos.length) return null;
  const img = (src: string, s: React.CSSProperties) =>
    <img src={src} alt="" style={{ display: "block", objectFit: "cover", flexShrink: 0, ...s }} />;
  if (photos.length === 1) return img(photos[0], { width: "100%", height: h1 });
  if (photos.length === 2)
    return <div style={{ display: "flex", gap }}>{photos.map((p) => img(p, { flex: 1, height: h2 + 48, minWidth: 0 }))}</div>;
  if (photos.length === 3)
    return (
      <div style={{ display: "flex", gap }}>
        {img(photos[0], { flex: 2, height: h1 - 10, minWidth: 0 })}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap, minWidth: 0 }}>
          {img(photos[1], { height: (h1 - 12) / 2, width: "100%" })}
          {img(photos[2], { height: (h1 - 12) / 2, width: "100%" })}
        </div>
      </div>
    );
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap }}>
      {photos.map((p, i) => img(p, { width: "100%", height: h2 }))}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
// TEMPLATE 0  ─  경복궁 (Gyeongbokgung Palace)
//   궁궐 지붕 실루엣 + 단청 + 노리개
//   짙은 남색 + 진홍 + 금 — 조선 왕실의 품격
// ══════════════════════════════════════════════════════════════
function T0({ photos, shopInfo, headline, message, price, kakao }: TplProps) {
  return (
    <div style={{ backgroundColor: "#0D1828", fontFamily: FS, overflow: "hidden", position: "relative" }}>

      {/* 단청 상단 띠 */}
      <DancheongBand height={10} />

      {/* 헤더 — 왕실 색채 */}
      <div style={{
        background: "linear-gradient(160deg,#1A0A2A 0%,#2A0D1A 40%,#3D1010 100%)",
        padding: "28px 24px 20px",
        position: "relative", overflow: "hidden",
      }}>
        {/* 경복궁 지붕 배경 */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.18, pointerEvents: "none" }}>
          <PalaceRoofline width={380} color="#C9943A" />
        </div>
        {/* 좌우 모란 배경 */}
        <div style={{ position: "absolute", top: 5, left: -10, opacity: 0.12, pointerEvents: "none" }}>
          <Peony size={100} color="#C9943A" />
        </div>
        <div style={{ position: "absolute", top: 5, right: -10, opacity: 0.12, pointerEvents: "none" }}>
          <Peony size={100} color="#C9943A" />
        </div>

        <div style={{ position: "relative", textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "#8A6018", letterSpacing: 6, marginBottom: 8 }}>
            ✦ 宮中 · ROYAL CAKE &amp; TTEOK ✦
          </div>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#FFF0D0", letterSpacing: 4, lineHeight: 1.1,
            textShadow: "0 0 40px rgba(201,148,58,0.5)" }}>
            {shopInfo.name || "케이크 & 떡"}
          </div>
          <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ flex: 1, height: 1, background: "linear-gradient(to right,transparent,#C9943A)" }} />
            <span style={{ color: "#C9943A", fontSize: 13 }}>✦</span>
            <span style={{ color: "#C9943A", fontSize: 8 }}>✦</span>
            <span style={{ color: "#C9943A", fontSize: 13 }}>✦</span>
            <div style={{ flex: 1, height: 1, background: "linear-gradient(to left,transparent,#C9943A)" }} />
          </div>
          <div style={{ marginTop: 6, fontSize: 11, color: "#C9943A", letterSpacing: 3 }}>
            주문제작 케이크 · 한과 · 떡
          </div>
        </div>
      </div>

      {/* 금 라인 */}
      <div style={{ height: 4, background: "linear-gradient(90deg,#2A1500,#C9943A,#F0D080,#C9943A,#2A1500)" }} />

      {/* 사진 + 노리개 */}
      <div style={{ position: "relative" }}>
        <PhotoGrid photos={photos} h1={288} h2={156} />
        {/* 양쪽 노리개 장식 */}
        <div style={{ position: "absolute", top: 0, left: 4, zIndex: 3, pointerEvents: "none" }}>
          <DetailedNorigae totalH={180} color="#8B1A1A" accent="#C9943A" />
        </div>
        <div style={{ position: "absolute", top: 0, right: 4, zIndex: 3, pointerEvents: "none" }}>
          <DetailedNorigae totalH={180} color="#1A3A7A" accent="#C9943A" />
        </div>
        {photos.length > 0 && (
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 70,
            background: "linear-gradient(to top,rgba(13,24,40,0.6),transparent)", pointerEvents: "none" }} />
        )}
      </div>

      {/* 홍보 문구 */}
      <div style={{ padding: "20px 28px 18px", background: "#0D1828", position: "relative", overflow: "hidden" }}>
        {/* 보자기 패턴 배경 */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none" }}>
          <BogajiBg width={380} height={200} opacity={0.05} />
        </div>

        {headline && (
          <div style={{ fontSize: 24, fontWeight: 900, color: "#E8C050", textAlign: "center",
            letterSpacing: 2, marginBottom: 10, position: "relative" }}>
            {headline}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, position: "relative" }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right,transparent,#C9943A55)" }} />
          <Peony size={14} color="#C9943A" /><Peony size={10} color="#E0B060" /><Peony size={14} color="#C9943A" />
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to left,transparent,#C9943A55)" }} />
        </div>
        {message && (
          <div style={{ fontSize: 13.5, color: "#B8A070", lineHeight: 1.95, textAlign: "center",
            marginBottom: 16, whiteSpace: "pre-line", position: "relative" }}>
            {message}
          </div>
        )}
        {price && (
          <div style={{ textAlign: "center", position: "relative" }}>
            <div style={{ display: "inline-block", border: "1.5px solid #C9943A",
              color: "#F0D080", fontSize: 18, fontWeight: 800,
              padding: "11px 36px", letterSpacing: 1,
              boxShadow: "0 0 24px rgba(201,148,58,0.2)" }}>
              {price}
            </div>
          </div>
        )}
      </div>

      {/* 금 라인 */}
      <div style={{ height: 4, background: "linear-gradient(90deg,#2A1500,#C9943A,#F0D080,#C9943A,#2A1500)" }} />

      {/* 연락처 */}
      <div style={{ background: "linear-gradient(160deg,#06090F,#0D1828)", padding: "20px 28px 24px", textAlign: "center" }}>
        {/* 궁궐 지붕 미니 장식 */}
        <div style={{ opacity: 0.10, marginBottom: 8, pointerEvents: "none" }}>
          <PalaceRoofline width={320} color="#C9943A" />
        </div>
        {shopInfo.phone && (
          <div style={{ fontSize: 26, fontWeight: 900, color: "#F0D080", letterSpacing: 3, marginBottom: 10 }}>
            📞 {shopInfo.phone}
          </div>
        )}
        {kakao && <div style={{ fontSize: 14, color: "#F9D900", fontWeight: 700, marginBottom: 8 }}>💬 카카오톡: {kakao}</div>}
        {shopInfo.address && <div style={{ fontSize: 13, color: "#786040", lineHeight: 1.7 }}>📍 {shopInfo.address}</div>}
        <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid rgba(201,148,58,0.18)",
          fontSize: 10, color: "#5A4018", letterSpacing: 3 }}>
          ✦ 당일 제작 · 정성을 담아 만듭니다 ✦
        </div>
      </div>

      {/* 단청 하단 띠 */}
      <DancheongBand height={10} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// TEMPLATE 1  ─  한복 봄날 (Hanbok Spring)
//   한복 여인 실루엣 + 매화 + 연꽃
//   소프트 자주빛 + 아이보리 — 봄날의 우아함
// ══════════════════════════════════════════════════════════════
function T1({ photos, shopInfo, headline, message, price, kakao }: TplProps) {
  return (
    <div style={{ backgroundColor: "#FDF5F8", fontFamily: FM, overflow: "hidden", position: "relative" }}>

      {/* 헤더 */}
      <div style={{
        background: "linear-gradient(150deg,#6B1A40 0%,#9B2D60 45%,#C4516A 100%)",
        padding: "30px 24px 26px",
        position: "relative", overflow: "hidden",
      }}>
        {/* 한복 여인 배경 — 좌우 */}
        <div style={{ position: "absolute", bottom: 0, left: -8, opacity: 0.18, pointerEvents: "none" }}>
          <HanbokFigure width={90} color="#FFF0D0" />
        </div>
        <div style={{ position: "absolute", bottom: 0, right: -8, opacity: 0.18, pointerEvents: "none" }}>
          <HanbokFigure width={90} color="#FFF0D0" />
        </div>
        {/* 매화 배경 */}
        {[{l:"20%",t:"10%",s:30},{l:"65%",t:"5%",s:24},{l:"42%",t:"15%",s:18}].map((b, i) => (
          <div key={i} style={{ position: "absolute", left: b.l, top: b.t, opacity: 0.15, pointerEvents: "none" }}>
            <PlumBlossom size={b.s} color="#FFD0DC" />
          </div>
        ))}

        <div style={{ position: "relative", textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "#FFB3C8", letterSpacing: 5, marginBottom: 8 }}>
            봄날의 케이크 &amp; 떡 · 주문제작
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, color: "white", letterSpacing: 3, lineHeight: 1.1,
            textShadow: "0 2px 16px rgba(0,0,0,0.3)" }}>
            {shopInfo.name || "케이크 & 떡"}
          </div>
          <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 8, alignItems: "center" }}>
            <PlumBlossom size={16} color="#FFD6E0" />
            <div style={{ height: 1, width: 40, background: "rgba(255,255,255,0.4)" }} />
            <PlumBlossom size={22} color="white" />
            <div style={{ height: 1, width: 40, background: "rgba(255,255,255,0.4)" }} />
            <PlumBlossom size={16} color="#FFD6E0" />
          </div>
          <div style={{ marginTop: 7, fontSize: 11, color: "#FFB3C8", letterSpacing: 2 }}>
            케이크 · 한과 · 맞춤 떡 전문
          </div>
        </div>
      </div>

      {/* 사진 — 한복 여인이 감싸는 형태 */}
      <div style={{ position: "relative", background: "#FDF5F8" }}>
        {/* 양쪽 한복 여인 실루엣 */}
        <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, zIndex: 2,
          display: "flex", alignItems: "flex-end", pointerEvents: "none" }}>
          <HanbokFigure width={52} color="#C4516A" opacity={0.20} />
        </div>
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, zIndex: 2,
          display: "flex", alignItems: "flex-end", pointerEvents: "none" }}>
          <HanbokFigure width={52} color="#6B1A40" opacity={0.20} />
        </div>

        <div style={{ padding: "12px 14px" }}>
          <div style={{ borderRadius: 18, overflow: "hidden",
            boxShadow: "0 8px 32px rgba(196,81,106,0.26)",
            border: "3px solid #F9A8C9" }}>
            <PhotoGrid photos={photos} h1={285} h2={155} />
          </div>
        </div>
      </div>

      {/* 홍보 문구 */}
      <div style={{ padding: "16px 26px 20px", background: "#FDF5F8", position: "relative" }}>
        {/* 연꽃 구분선 */}
        <LotusFrame width={340} color="#C4516A" />

        {headline && (
          <div style={{ fontSize: 22, fontWeight: 800, color: "#6B1A40", textAlign: "center",
            letterSpacing: 1, margin: "12px 0 10px" }}>
            {headline}
          </div>
        )}
        {message && (
          <div style={{ fontSize: 13.5, color: "#5A2030", lineHeight: 1.95, textAlign: "center",
            marginBottom: 14, whiteSpace: "pre-line" }}>
            {message}
          </div>
        )}
        {price && (
          <div style={{ textAlign: "center", marginBottom: 12 }}>
            <div style={{ display: "inline-block",
              background: "linear-gradient(135deg,#C4516A,#E8708A)",
              color: "white", fontSize: 17, fontWeight: 900,
              padding: "11px 36px", borderRadius: 50,
              boxShadow: "0 5px 20px rgba(196,81,106,0.42)" }}>
              {price}
            </div>
          </div>
        )}

        <LotusFrame width={340} color="#C4516A" />
      </div>

      {/* 푸터 */}
      <div style={{
        background: "linear-gradient(150deg,#3A0A20,#6B1A40)",
        padding: "20px 28px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        {/* 한복 여인 푸터 배경 */}
        <div style={{ position: "absolute", bottom: 0, left: 8, opacity: 0.12, pointerEvents: "none" }}>
          <HanbokFigure width={70} color="#FFD6E0" />
        </div>
        <div style={{ position: "absolute", bottom: 0, right: 8, opacity: 0.12, pointerEvents: "none" }}>
          <HanbokFigure width={70} color="#FFD6E0" />
        </div>

        <div style={{ position: "relative" }}>
          {shopInfo.phone && (
            <div style={{ fontSize: 26, fontWeight: 900, color: "white", letterSpacing: 2, marginBottom: 10,
              textShadow: "0 1px 8px rgba(0,0,0,0.3)" }}>
              📞 {shopInfo.phone}
            </div>
          )}
          {kakao && <div style={{ fontSize: 14, color: "#F9D900", fontWeight: 700, marginBottom: 8 }}>💬 카카오톡: {kakao}</div>}
          {shopInfo.address && <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}>📍 {shopInfo.address}</div>}
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.18)",
            fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: 2 }}>
            당일 제작 · 정성을 담아 만듭니다
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// TEMPLATE 2  ─  노리개 잔치 (Norigae Celebration)
//   대형 노리개 + 국화 + 보자기 색동 패턴
//   따뜻한 아이보리 + 자주빛 + 금 — 한국 잔치 분위기
// ══════════════════════════════════════════════════════════════
function T2({ photos, shopInfo, headline, message, price, kakao }: TplProps) {
  return (
    <div style={{ backgroundColor: "#FBF5EA", fontFamily: FM, overflow: "hidden", position: "relative" }}>

      {/* 보자기 상단 색동 바 */}
      <div style={{ height: 8, background: "linear-gradient(90deg,#CC2929 0%,#D4AC0D 20%,#2E8B57 40%,#1E3F7C 60%,#9B2D7F 80%,#CC2929 100%)" }} />

      {/* 헤더 */}
      <div style={{
        background: "linear-gradient(160deg,#2A0E14,#4A1828,#5C2030)",
        padding: "26px 24px 22px",
        position: "relative", overflow: "hidden",
      }}>
        {/* 국화 배경 */}
        <div style={{ position: "absolute", top: 6, left: 6, opacity: 0.14, pointerEvents: "none" }}>
          <Chrysanthemum size={80} color="#C9943A" />
        </div>
        <div style={{ position: "absolute", top: 6, right: 6, opacity: 0.14, pointerEvents: "none" }}>
          <Chrysanthemum size={80} color="#C9943A" />
        </div>
        <div style={{ position: "absolute", bottom: -10, left: "50%",
          transform: "translateX(-50%)", opacity: 0.07, pointerEvents: "none" }}>
          <Chrysanthemum size={140} color="#F0D080" />
        </div>

        <div style={{ position: "relative", textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "#C9943A", letterSpacing: 5, marginBottom: 8 }}>
            ✦ 잔치 · CELEBRATION CAKE &amp; TTEOK ✦
          </div>
          <div style={{ fontSize: 33, fontWeight: 800, color: "#FFF0D0", letterSpacing: 3, lineHeight: 1.1 }}>
            {shopInfo.name || "케이크 & 떡"}
          </div>
          <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 10 }}>
            <Chrysanthemum size={18} color="#C9943A" />
            <Chrysanthemum size={24} color="#F0D080" />
            <Chrysanthemum size={18} color="#C9943A" />
          </div>
          <div style={{ marginTop: 6, fontSize: 11, color: "#C9943A", letterSpacing: 2 }}>
            주문제작 케이크 · 한과 · 떡
          </div>
        </div>
      </div>

      {/* 금 띠 */}
      <div style={{ height: 4, background: "linear-gradient(90deg,#2A1500,#C9943A,#F0D080,#C9943A,#2A1500)" }} />

      {/* 사진 — 노리개로 장식 */}
      <div style={{ position: "relative", background: "#FBF5EA" }}>
        {/* 노리개 장식 */}
        <div style={{ position: "absolute", top: -8, left: 6, zIndex: 3, pointerEvents: "none" }}>
          <DetailedNorigae totalH={200} color="#8B1A1A" accent="#C9943A" />
        </div>
        <div style={{ position: "absolute", top: -8, right: 6, zIndex: 3, pointerEvents: "none" }}>
          <DetailedNorigae totalH={200} color="#1A3A7A" accent="#D4AC0D" />
        </div>
        <div style={{ position: "absolute", top: -8, left: "50%",
          transform: "translateX(-50%)", zIndex: 3, pointerEvents: "none" }}>
          <DetailedNorigae totalH={160} color="#2E8B57" accent="#F0D080" />
        </div>

        <div style={{ padding: "10px 14px 14px" }}>
          <div style={{ border: "3px solid #C9943A", overflow: "hidden",
            boxShadow: "0 6px 24px rgba(74,24,40,0.2)" }}>
            <PhotoGrid photos={photos} h1={282} h2={153} />
          </div>
        </div>
      </div>

      {/* 홍보 문구 */}
      <div style={{ padding: "16px 26px 20px", background: "#FBF5EA", position: "relative", overflow: "hidden" }}>
        {/* 보자기 배경 */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none" }}>
          <BogajiBg width={380} height={200} opacity={0.04} />
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <LotusFrame width={340} color="#4A1828" />
        </div>

        {headline && (
          <div style={{ fontSize: 23, fontWeight: 800, color: "#2A0E14", textAlign: "center",
            letterSpacing: 1, marginBottom: 10, position: "relative" }}>
            {headline}
          </div>
        )}
        {message && (
          <div style={{ fontSize: 13.5, color: "#4A2818", lineHeight: 1.95, textAlign: "center",
            marginBottom: 16, whiteSpace: "pre-line", position: "relative" }}>
            {message}
          </div>
        )}
        {price && (
          <div style={{ textAlign: "center", position: "relative" }}>
            <div style={{ display: "inline-block",
              background: "linear-gradient(135deg,#4A1828,#8B2040)",
              color: "#F0D080", fontSize: 18, fontWeight: 800,
              padding: "11px 36px",
              border: "1.5px solid #C9943A",
              boxShadow: "0 4px 18px rgba(74,24,40,0.35)" }}>
              {price}
            </div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>
          <LotusFrame width={340} color="#4A1828" />
        </div>
      </div>

      {/* 연락처 */}
      <div style={{
        background: "linear-gradient(160deg,#18080C,#2A1010)",
        padding: "20px 28px", textAlign: "center",
      }}>
        {shopInfo.phone && (
          <div style={{ fontSize: 26, fontWeight: 900, color: "#F0D080", letterSpacing: 3, marginBottom: 10 }}>
            📞 {shopInfo.phone}
          </div>
        )}
        {kakao && <div style={{ fontSize: 14, color: "#F9D900", fontWeight: 700, marginBottom: 8 }}>💬 카카오톡: {kakao}</div>}
        {shopInfo.address && <div style={{ fontSize: 13, color: "#786040", lineHeight: 1.7 }}>📍 {shopInfo.address}</div>}
        <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid rgba(201,148,58,0.18)",
          fontSize: 10, color: "#5A4018", letterSpacing: 3 }}>
          ✦ 당일 제작 · 신선한 재료 · 정성을 담아 ✦
        </div>
      </div>

      {/* 보자기 하단 색동 바 */}
      <div style={{ height: 8, background: "linear-gradient(90deg,#9B2D7F 0%,#1E3F7C 20%,#2E8B57 40%,#D4AC0D 60%,#CC2929 80%,#9B2D7F 100%)" }} />
    </div>
  );
}

// ── 템플릿 목록 ──────────────────────────────────────────────────
const TEMPLATES = [
  { id: 0, name: "경복궁", nameEn: "Palace",    icon: "🏯", color: "#2A3D7A", previewBg: "#0D1828", desc: "궁궐·노리개·단청", descEn: "Palace · Dancheong" },
  { id: 1, name: "한복 봄날", nameEn: "Spring",  icon: "👘", color: "#9B2D60", previewBg: "#FDF5F8", desc: "한복·매화·연꽃",   descEn: "Hanbok · Blossom"  },
  { id: 2, name: "노리개 잔치", nameEn: "Festive", icon: "🎀", color: "#4A1828", previewBg: "#FBF5EA", desc: "노리개·국화·보자기", descEn: "Norigae · Flower" },
];

const MOCK: TplProps = {
  photos: [],
  shopInfo: { name: "케이크 & 떡", phone: "010-0000-0000", address: "서울시" },
  headline: "봄맞이 특가", message: "정성껏 만든 케이크와 떡",
  price: "35,000원부터", kakao: "sample",
};

const MAX_PHOTOS = 4;

function PaperInfoCard({ type }: { type: "flyer" | "sticker" }) {
  const [open, setOpen] = useState(false);
  const { lang, t } = useLanguage();
  return (
    <div className="rounded-2xl overflow-hidden border-2 border-blue-200 bg-blue-50">
      <button onClick={() => setOpen(v => !v)}
        className="w-full px-4 py-3 flex items-center justify-between text-left">
        <span className="font-bold text-blue-800 text-sm">🛒 {t("어떤 용지·인화지를 사야 하나요?", "What paper do I need to print this?")}</span>
        <span className="text-blue-400 text-xs font-bold">{open ? t("▲ 닫기", "▲ Close") : t("▼ 보기", "▼ Show")}</span>
      </button>
      {open && (
        <div className="px-4 pb-4 text-sm text-blue-900 leading-relaxed space-y-3 border-t border-blue-200 pt-3">
          {type === "flyer" ? (
            lang === "ko" ? (
              <>
                <div>
                  <p className="font-bold mb-1">📄 전단지 인쇄용 용지</p>
                  <p>• <strong>A4 고광택 사진용지</strong> — 가장 선명하게 나옵니다</p>
                  <p className="text-blue-700">  → 쿠팡/네이버: "A4 광택 잉크젯 사진용지" 검색</p>
                  <p>• <strong>한솔 / 캐논 / 엡손</strong> 포토페이퍼 A4 (20~50매)</p>
                  <p>• 일반 복사지에 출력해도 되지만 색상이 흐릿해요</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🏪 편의점 인쇄 방법</p>
                  <p>① 이미지 저장 → 카카오톡으로 본인에게 전송</p>
                  <p>② CU·GS25·세븐일레븐 복합기에서 사진 인쇄 선택</p>
                  <p>③ A4 컬러 인쇄 ≈ 400~500원</p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="font-bold mb-1">📄 Recommended Paper</p>
                  <p>• <strong>A4 Glossy Photo Paper</strong> — best print quality</p>
                  <p className="text-blue-700">  → Search: "A4 glossy inkjet photo paper" on Amazon</p>
                  <p>• Canon / Epson / HP Photo Paper A4 (20–50 sheets)</p>
                  <p>• Regular copy paper works too, but colors will look dull</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🏪 Printing at a Copy Shop</p>
                  <p>① Save the image to your phone</p>
                  <p>② Go to a local print shop or office supply store</p>
                  <p>③ Select A4 color print — usually around $0.50–$1.00</p>
                </div>
              </>
            )
          ) : (
            lang === "ko" ? (
              <>
                <div>
                  <p className="font-bold mb-1">🔵 감사 스티커 (60×60mm 원형)</p>
                  <p>• <strong>폼텍 원형 라벨 60mm</strong> — 원형 스티커 용지, A4 1장에 12개</p>
                  <p>• <strong>이지글로 원형 50mm</strong> — 다이소·문구점 판매</p>
                  <p className="text-blue-700">  → 네이버: "원형 라벨 60mm 스티커 용지" 검색</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🏷️ 미니 라벨 (90×50mm)</p>
                  <p>• <strong>폼텍 LS-3140</strong> — 99.1×42.3mm, A4 1장에 14칸</p>
                  <p>• <strong>폼텍 LS-3130</strong> — 105×42.3mm, A4 1장에 12칸</p>
                  <p className="text-blue-700">  → 네이버: "폼텍 LS-3140" 검색 (약 5,000~8,000원/100장)</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🖨️ 추천 프린터</p>
                  <p>• <strong>컬러 잉크젯</strong>: Canon PIXMA / Epson EcoTank — 잉크 절약형</p>
                  <p>• <strong>라벨 전용</strong>: Brother QL-820NWB — 잉크 없이 열전사 (흑백 전용)</p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="font-bold mb-1">🔵 Gift Sticker (60×60mm Round)</p>
                  <p>• <strong>Round label sticker paper 60mm</strong> — 12 per A4 sheet</p>
                  <p className="text-blue-700">  → Search: "round label sticker paper 60mm" on Amazon</p>
                  <p>• Or print on regular A4 sticker paper and cut to shape</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🏷️ Mini Label (90×50mm)</p>
                  <p>• <strong>Avery 5163</strong> — 99.1×42.3mm, 14 per sheet (closest match)</p>
                  <p>• Any rectangular label paper around 90×50mm works</p>
                  <p className="text-blue-700">  → Search: "Avery label 99x42mm" on Amazon</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🖨️ Recommended Printer</p>
                  <p>• <strong>Color Inkjet</strong>: Canon PIXMA / Epson EcoTank — ink-efficient</p>
                  <p>• <strong>Label Printer</strong>: Brother QL-820NWB — no ink needed (B&W only)</p>
                </div>
              </>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default function FlyerPage() {
  const router = useRouter();
  const { lang, toggleLang, t } = useLanguage();
  const flyerMobileRef  = useRef<HTMLDivElement>(null);
  const flyerDesktopRef = useRef<HTMLDivElement>(null);

  const [shopInfo, setShopInfo] = useState<ShopInfo>({ name: "", phone: "", address: "" });
  const [photos, setPhotos]     = useState<string[]>([]);
  const [headline, setHeadline] = useState("");
  const [message, setMessage]   = useState("");
  const [price, setPrice]       = useState("");
  const [kakao, setKakao]       = useState("");
  const [tplIdx, setTplIdx]     = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    try {
      const d = localStorage.getItem("shopInfo");
      if (d) { const i = JSON.parse(d); setShopInfo(i); setKakao(i.kakao || ""); }
      setTplIdx(Math.min(parseInt(localStorage.getItem("lastTpl") || "0"), 2));
    } catch {}
  }, []);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files || []).slice(0, MAX_PHOTOS - photos.length).forEach(file => {
      const r = new FileReader();
      r.onload = ev => { setPhotos(p => [...p, ev.target?.result as string]); setShowPreview(false); };
      r.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const handleMake = () => {
    if (!photos.length) { alert(t("사진을 최소 1장 선택해주세요!", "Please add at least 1 photo!")); return; }
    setShowPreview(true);
    localStorage.setItem("lastTpl", String(tplIdx));
    setTimeout(() => flyerMobileRef.current?.scrollIntoView({ behavior: "smooth" }), 150);
  };

  const handleDownload = async () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const el = (isMobile ? flyerMobileRef : flyerDesktopRef).current;
    if (!el) return;
    setDownloading(true);
    try {
      await document.fonts.ready;
      const h2c = (await import("html2canvas")).default;
      const canvas = await h2c(el, { scale: 3, useCORS: true, allowTaint: true });
      const a = document.createElement("a");
      a.download = `${shopInfo.name || t("전단지", "flyer")}_${lang === "ko" ? TEMPLATES[tplIdx].name : TEMPLATES[tplIdx].nameEn}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    } catch { alert("저장 중 오류가 났어요. 스크린샷으로 저장해주세요!"); }
    finally { setDownloading(false); }
  };

  const handlePrint = async () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const el = (isMobile ? flyerMobileRef : flyerDesktopRef).current;
    if (!el) return;
    setDownloading(true);
    try {
      await document.fonts.ready;
      const h2c = (await import("html2canvas")).default;
      const canvas = await h2c(el, { scale: 3, useCORS: true, allowTaint: true });
      const imgUrl = canvas.toDataURL("image/png");
      const win = window.open("", "_blank");
      if (!win) { alert(t("팝업이 차단됐어요.\n주소창 오른쪽 팝업 차단 아이콘을 눌러 허용해주세요.", "Pop-up blocked.\nPlease allow pop-ups for this site and try again.")); return; }
      win.document.write(`<!DOCTYPE html><html><head><title>${t("전단지 인쇄", "Print Flyer")}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:#fff}
img{display:block;width:100%;height:auto}
@media print{@page{margin:0;size:A4 portrait}img{width:210mm;height:auto}}</style></head>
<body><img src="${imgUrl}">
<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script>
</body></html>`);
      win.document.close();
    } catch { alert("오류가 났어요. 이미지 저장 후 직접 인쇄해주세요!"); }
    finally { setDownloading(false); }
  };

  const tplProps: TplProps = { photos, shopInfo, headline, message, price, kakao };
  const renderFlyer = () => {
    if (tplIdx === 0) return <T0 {...tplProps} />;
    if (tplIdx === 1) return <T1 {...tplProps} />;
    return <T2 {...tplProps} />;
  };

  const PREVIEW_W = 116;
  const FLYER_W   = 380;
  const SCALE     = PREVIEW_W / FLYER_W;
  const PREVIEW_H = Math.round(PREVIEW_W * 1.45);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="text-white px-6 py-5 flex items-center gap-4"
        style={{ background: TEMPLATES[tplIdx].color }}>
        <button onClick={() => router.back()} className="text-white/80 hover:text-white">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold">🧾 {t("전단지 만들기", "Make a Flyer")}</h1>
        <button onClick={toggleLang}
          className="ml-auto bg-white/20 hover:bg-white/30 rounded-full px-3 py-1.5 text-sm font-bold transition-colors">
          {lang === "ko" ? "🇺🇸 EN" : "🇰🇷 한국어"}
        </button>
      </header>

      <div className="flex-1 grid md:grid-cols-[1fr_420px]">

        {/* ── 왼쪽: 폼 ── */}
        <main className="p-5 flex flex-col gap-5 pb-12">

          {/* ① 시안 */}
          <div className="rounded-2xl p-4" style={{ background: "#F8F5FF", border: "1.5px solid #E0D8F8" }}>
            <p className="font-bold text-purple-800 text-lg mb-3">{t("① 디자인 시안 선택", "① Choose a Design")}</p>
            <div className="grid grid-cols-3 gap-3">
              {TEMPLATES.map(tpl => {
                const sel = tplIdx === tpl.id;
                return (
                  <button key={tpl.id}
                    onClick={() => { setTplIdx(tpl.id); setShowPreview(false); }}
                    className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
                    style={{ outline: "none" }}>
                    <div style={{
                      width: PREVIEW_W, height: PREVIEW_H,
                      overflow: "hidden", borderRadius: 10,
                      border: sel ? `3px solid ${tpl.color}` : "2px solid #e5e7eb",
                      boxShadow: sel ? `0 0 0 2px ${tpl.color}40, 0 4px 14px ${tpl.color}30` : "0 2px 6px rgba(0,0,0,0.08)",
                      position: "relative", background: tpl.previewBg, transition: "all 0.2s",
                    }}>
                      <div style={{ width: FLYER_W, transform: `scale(${SCALE})`,
                        transformOrigin: "top left", pointerEvents: "none" }}>
                        {tpl.id === 0 && <T0 {...MOCK} />}
                        {tpl.id === 1 && <T1 {...MOCK} />}
                        {tpl.id === 2 && <T2 {...MOCK} />}
                      </div>
                      {sel && (
                        <div style={{ position: "absolute", top: 4, right: 4,
                          background: tpl.color, borderRadius: "50%", width: 18, height: 18,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 10, color: "white", fontWeight: 700 }}>✓</div>
                      )}
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold" style={{ color: sel ? tpl.color : "#374151" }}>
                        {tpl.icon} {lang === "ko" ? tpl.name : tpl.nameEn}
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">{lang === "ko" ? tpl.desc : tpl.descEn}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ② 사진 */}
          <div className="bg-rose-50 rounded-2xl p-4 border border-rose-100">
            <div className="flex items-center justify-between mb-3">
              <p className="font-bold text-rose-800 text-lg">{t("② 상품 사진", "② Product Photos")}
                <span className="text-sm font-normal text-rose-400 ml-1">{t("(최대 4장)", "(up to 4)")}</span>
              </p>
              <span className="text-sm text-rose-400">{photos.length}/4</span>
            </div>
            {photos.length > 0 && (
              <div className="flex gap-2 flex-wrap mb-3">
                {photos.map((p, i) => (
                  <div key={i} className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p} alt="" className="w-20 h-20 object-cover rounded-xl border-2 border-rose-300" />
                    <button onClick={() => { setPhotos(prev => prev.filter((_, j) => j !== i)); setShowPreview(false); }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs font-bold shadow flex items-center justify-center">
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
            {photos.length < MAX_PHOTOS && (
              <div className="w-full border-2 border-dashed border-rose-300 rounded-2xl py-6 text-center bg-white transition-all relative">
                <input
                  type="file" accept="image/*" multiple onChange={handlePhotoSelect}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer" }}
                />
                <div className="text-4xl mb-1">📷</div>
                <p className="text-rose-500 font-medium">{t(`사진 추가 (${photos.length}/4)`, `Add Photos (${photos.length}/4)`)}</p>
                <p className="text-rose-300 text-xs mt-1">{t("여러 장 한번에 선택 가능", "Select multiple at once")}</p>
              </div>
            )}
          </div>

          {/* ③ 홍보 문구 */}
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
            <p className="font-bold text-amber-800 text-lg mb-3">{t("③ 홍보 문구", "③ Promotion Text")}</p>
            <div className="flex flex-col gap-3">
              <input type="text" placeholder={t("큰 제목 (예: 이번 주 특가!)", "Headline (e.g. This Week's Special!)")} value={headline}
                onChange={e => { setHeadline(e.target.value); }}
                className="w-full border-2 border-amber-200 rounded-xl px-4 py-3 text-lg focus:border-amber-400 focus:outline-none bg-white" />
              <textarea placeholder={t("소개 문구", "Description")} value={message} rows={3}
                onChange={e => { setMessage(e.target.value); }}
                className="w-full border-2 border-amber-200 rounded-xl px-4 py-3 text-base focus:border-amber-400 focus:outline-none bg-white resize-none" />
              <input type="text" placeholder={t("가격·특가 (예: 35,000원 / 2개 10% 할인)", "Price / Deal (e.g. $30 / 10% off 2)")} value={price}
                onChange={e => { setPrice(e.target.value); }}
                className="w-full border-2 border-amber-200 rounded-xl px-4 py-3 text-lg focus:border-amber-400 focus:outline-none bg-white" />
            </div>
          </div>

          {/* ④ 연락처 */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <p className="font-bold text-gray-700 text-lg mb-1">{t("④ 연락처 확인", "④ Contact Info")}</p>
            <p className="text-gray-400 text-xs mb-3">{t("설정에서 저장한 정보가 자동으로 들어가요", "Auto-filled from your Settings")}</p>
            <div className="flex flex-col gap-2">
              {[["🏪", shopInfo.name || t("상호명 없음", "No shop name")], ["📞", shopInfo.phone || t("전화번호 없음", "No phone")], ["📍", shopInfo.address || t("주소 없음", "No address")]].map(([icon, val], i) => (
                <div key={i} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-200">
                  <span>{icon}</span><span className="text-gray-700 text-sm">{val}</span>
                </div>
              ))}
              <input type="text" placeholder={t("카카오톡 ID (선택)", "KakaoTalk ID (optional)")} value={kakao}
                onChange={e => { setKakao(e.target.value); }}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 text-base focus:border-yellow-400 focus:outline-none bg-white" />
            </div>
            <button onClick={() => router.push("/settings")} className="mt-2 text-rose-400 text-sm underline">
              {t("정보 수정하기 →", "Edit Info →")}
            </button>
          </div>

          {/* 만들기 버튼 — 모바일 전용 */}
          <button onClick={handleMake}
            className="w-full md:hidden text-white font-bold text-xl py-5 rounded-2xl shadow-lg active:scale-95 transition-all"
            style={{ background: TEMPLATES[tplIdx].color }}>
            ✨ {TEMPLATES[tplIdx].icon} {lang === "ko" ? TEMPLATES[tplIdx].name : TEMPLATES[tplIdx].nameEn} {t("전단지 만들기!", "Make Flyer!")}
          </button>

          {/* 모바일 미리보기 */}
          {showPreview && (
            <div className="mt-2 md:hidden">
              <div className="flex items-center justify-between mb-4">
                <p className="font-bold text-gray-700 text-lg">🎉 {t("완성된 전단지", "Your Flyer is Ready")}</p>
                <span className="text-sm px-3 py-1 rounded-full text-white font-medium"
                  style={{ background: TEMPLATES[tplIdx].color }}>
                  {TEMPLATES[tplIdx].icon} {lang === "ko" ? TEMPLATES[tplIdx].name : TEMPLATES[tplIdx].nameEn}
                </span>
              </div>
              <div ref={flyerMobileRef} style={{ width: "100%", overflow: "hidden" }}>
                {renderFlyer()}
              </div>
              <div className="mt-4 flex flex-col gap-3">
                <button onClick={handlePrint} disabled={downloading}
                  className="w-full text-white font-bold text-xl py-5 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-60"
                  style={{ background: TEMPLATES[tplIdx].color }}>
                  {downloading ? t("⏳ 준비 중...", "⏳ Preparing...") : t("🖨️ 바로 인쇄하기", "🖨️ Print Now")}
                </button>
                <button onClick={handleDownload} disabled={downloading}
                  className="w-full font-bold text-lg py-4 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-60 bg-gray-700 text-white">
                  {downloading ? t("⏳ 저장 중...", "⏳ Saving...") : t("💾 이미지로 저장 (편의점 인쇄용)", "💾 Save as Image (for printing)")}
                </button>
                <PaperInfoCard type="flyer" />
                <button onClick={() => { setShowPreview(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium py-3 rounded-2xl transition-all">
                  ✏️ {t("다시 편집하기", "Edit Again")}
                </button>
              </div>
            </div>
          )}
        </main>

        {/* ── 오른쪽: 데스크탑 실시간 미리보기 ── */}
        <aside className="hidden md:flex flex-col gap-4 sticky top-0 h-screen overflow-y-auto bg-gray-50 border-l border-gray-200 p-6">
          <div className="text-center">
            <p className="font-bold text-gray-700 text-lg">{t("실시간 미리보기", "Live Preview")}</p>
            <p className="text-xs text-gray-400 mt-1">{t("입력하면 바로 적용돼요", "Updates as you type")}</p>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <span className="text-sm font-bold px-3 py-1 rounded-full text-white"
              style={{ background: TEMPLATES[tplIdx].color }}>
              {TEMPLATES[tplIdx].icon} {lang === "ko" ? TEMPLATES[tplIdx].name : TEMPLATES[tplIdx].nameEn}
            </span>
          </div>

          {/* 전단지 렌더 — 다운로드 대상 */}
          <div ref={flyerDesktopRef} style={{ width: 380 }}>
            {renderFlyer()}
          </div>

          <button onClick={handlePrint} disabled={!photos.length || downloading}
            className="w-full text-white font-bold text-lg py-4 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-40"
            style={{ background: TEMPLATES[tplIdx].color }}>
            {downloading ? t("⏳ 준비 중...", "⏳ Preparing...") : t("🖨️ 바로 인쇄하기", "🖨️ Print Now")}
          </button>
          <button onClick={handleDownload} disabled={!photos.length || downloading}
            className="w-full font-bold text-base py-3 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-40 bg-gray-700 text-white">
            {downloading ? t("⏳ 저장 중...", "⏳ Saving...") : t("💾 이미지로 저장 (편의점 인쇄용)", "💾 Save as Image (for printing)")}
          </button>
          {!photos.length && (
            <p className="text-center text-gray-400 text-xs -mt-2">
              {t("② 사진을 먼저 추가해주세요", "② Add photos first")}
            </p>
          )}
          <PaperInfoCard type="flyer" />
        </aside>

      </div>
    </div>
  );
}
