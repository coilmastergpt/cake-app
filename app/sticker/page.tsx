"use client";
import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  PlumBlossom, Peony, MinhwaCorner, Chrysanthemum, DancheongBand,
} from "../components/KoreanSVG";
import { useLanguage } from "../lib/useLanguage";

const FS = "var(--font-noto-serif-kr),'Apple SD Gothic Neo',serif";

const EVENT_TYPES = [
  {
    key: "baekil", label: "백일", labelEn: "100 Days", emoji: "🍼", hanja: "百日",
    bg: "linear-gradient(150deg,#1C3555 0%,#0E1E38 55%,#1A1040 100%)",
    accent: "#7BC8EA", subColor: "#A8CCEE", glow: "rgba(123,200,234,0.4)",
    deco: "plum",
  },
  {
    key: "dol", label: "돌", labelEn: "1st B-Day", emoji: "👶", hanja: "첫돌",
    bg: "linear-gradient(150deg,#5C1A00 0%,#3A0A00 55%,#4A1408 100%)",
    accent: "#FFB84C", subColor: "#FFD89B", glow: "rgba(255,184,76,0.4)",
    deco: "peony",
  },
  {
    key: "birthday", label: "생일", labelEn: "Birthday", emoji: "🎂", hanja: "生日",
    bg: "linear-gradient(150deg,#380A4A 0%,#1E0830 55%,#2A0840 100%)",
    accent: "#FF85C2", subColor: "#FFB3D9", glow: "rgba(255,133,194,0.4)",
    deco: "plum",
  },
  {
    key: "hwangap", label: "환갑", labelEn: "60th B-Day", emoji: "🎊", hanja: "還甲",
    bg: "linear-gradient(150deg,#3D1010 0%,#1A0808 55%,#2A0D0D 100%)",
    accent: "#C9943A", subColor: "#D4AC6A", glow: "rgba(201,148,58,0.5)",
    deco: "peony-corner",
  },
  {
    key: "chilsun", label: "칠순", labelEn: "70th B-Day", emoji: "🌟", hanja: "七旬",
    bg: "linear-gradient(150deg,#2A0E3D 0%,#150828 55%,#200D38 100%)",
    accent: "#C9943A", subColor: "#D4AC6A", glow: "rgba(201,148,58,0.5)",
    deco: "peony-corner",
  },
  {
    key: "palmship", label: "팔순", labelEn: "80th B-Day", emoji: "👑", hanja: "八旬",
    bg: "linear-gradient(150deg,#0D1828 0%,#081020 55%,#142030 100%)",
    accent: "#C9943A", subColor: "#D4AC6A", glow: "rgba(201,148,58,0.5)",
    deco: "peony-corner",
  },
  {
    key: "wedding", label: "결혼", labelEn: "Wedding", emoji: "💍", hanja: "結婚",
    bg: "linear-gradient(150deg,#2A0D1A 0%,#180A12 55%,#220D18 100%)",
    accent: "#E8A4B8", subColor: "#F0C8D8", glow: "rgba(232,164,184,0.4)",
    deco: "chrysanthemum",
  },
  {
    key: "anniversary", label: "기념일", labelEn: "Anniversary", emoji: "💝", hanja: "記念",
    bg: "linear-gradient(150deg,#3D1010 0%,#1A0808 55%,#2A0D0D 100%)",
    accent: "#FFD700", subColor: "#FFE566", glow: "rgba(255,215,0,0.4)",
    deco: "chrysanthemum-corner",
  },
];

type EventType = typeof EVENT_TYPES[0];
type StickerFormat = "big" | "mini";

function BgDeco({ deco, accent }: { deco: string; accent: string }) {
  const corners = (size: number, opacity: number) =>
    ([[ 8,undefined, 8,undefined, 0],
      [ 8,undefined,undefined, 8,90],
      [undefined, 8, 8,undefined,270],
      [undefined, 8,undefined, 8,180]] as [number|undefined,number|undefined,number|undefined,number|undefined,number][])
    .map(([t,b,l,r,rot], i) => (
      <div key={i} style={{ position:"absolute", top:t, bottom:b, left:l, right:r, opacity, pointerEvents:"none" }}>
        <MinhwaCorner size={size} color={accent} rotate={rot} />
      </div>
    ));

  if (deco === "plum") return (
    <>
      {([{x:4,y:14,s:30,o:0.18},{x:196,y:12,s:24,o:0.14},{x:5,y:162,s:26,o:0.14},{x:198,y:160,s:28,o:0.16},{x:108,y:4,s:20,o:0.12}] as {x:number;y:number;s:number;o:number}[]).map((p,i)=>(
        <div key={i} style={{position:"absolute",left:p.x,top:p.y,opacity:p.o,pointerEvents:"none"}}>
          <PlumBlossom size={p.s} color={accent}/>
        </div>
      ))}
      <div style={{position:"absolute",top:-20,left:-20,opacity:0.07,pointerEvents:"none"}}>
        <Peony size={140} color={accent}/>
      </div>
    </>
  );

  if (deco === "peony") return (
    <>
      <div style={{position:"absolute",top:-20,left:-20,opacity:0.12,pointerEvents:"none"}}>
        <Peony size={140} color={accent}/>
      </div>
      <div style={{position:"absolute",bottom:-20,right:-20,opacity:0.10,pointerEvents:"none"}}>
        <Peony size={120} color={accent}/>
      </div>
      {([{x:8,y:14,s:20,o:0.16},{x:200,y:12,s:20,o:0.16}] as {x:number;y:number;s:number;o:number}[]).map((p,i)=>(
        <div key={i} style={{position:"absolute",left:p.x,top:p.y,opacity:p.o,pointerEvents:"none"}}>
          <PlumBlossom size={p.s} color={accent}/>
        </div>
      ))}
    </>
  );

  if (deco === "peony-corner") return (
    <>
      {corners(26, 0.22)}
      <div style={{position:"absolute",top:-20,left:-20,opacity:0.13,pointerEvents:"none"}}>
        <Peony size={140} color={accent}/>
      </div>
      <div style={{position:"absolute",bottom:-20,right:-20,opacity:0.10,pointerEvents:"none"}}>
        <Peony size={120} color={accent}/>
      </div>
    </>
  );

  if (deco === "chrysanthemum") return (
    <>
      <div style={{position:"absolute",top:-20,left:-20,opacity:0.12,pointerEvents:"none"}}>
        <Chrysanthemum size={130} color={accent}/>
      </div>
      <div style={{position:"absolute",bottom:-20,right:-20,opacity:0.10,pointerEvents:"none"}}>
        <Chrysanthemum size={110} color={accent}/>
      </div>
      {([{x:6,y:12,s:24,o:0.16},{x:196,y:10,s:20,o:0.14},{x:8,y:168,s:22,o:0.14},{x:198,y:166,s:24,o:0.16}] as {x:number;y:number;s:number;o:number}[]).map((p,i)=>(
        <div key={i} style={{position:"absolute",left:p.x,top:p.y,opacity:p.o,pointerEvents:"none"}}>
          <PlumBlossom size={p.s} color={accent}/>
        </div>
      ))}
    </>
  );

  if (deco === "chrysanthemum-corner") return (
    <>
      {corners(26, 0.22)}
      <div style={{position:"absolute",top:-20,left:-20,opacity:0.13,pointerEvents:"none"}}>
        <Chrysanthemum size={140} color={accent}/>
      </div>
      <div style={{position:"absolute",bottom:-20,right:-20,opacity:0.10,pointerEvents:"none"}}>
        <Chrysanthemum size={120} color={accent}/>
      </div>
    </>
  );

  return null;
}

interface StickerVisualProps {
  ev: EventType;
  photo: string;
  personName: string;
  eventDate: string;
  message: string;
  shopInfo: { name: string; phone: string };
}

function StickerVisual({ ev, photo, personName, eventDate, message, shopInfo }: StickerVisualProps) {
  return (
    <div style={{
      width: 240, height: 240,
      background: ev.bg,
      position: "relative",
      overflow: "hidden",
      fontFamily: FS,
      boxSizing: "border-box",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }}>
        <DancheongBand height={8} />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 2 }}>
        <DancheongBand height={8} />
      </div>

      <BgDeco deco={ev.deco} accent={ev.accent} />

      <div style={{
        position: "absolute", top: 8, bottom: 8, left: 0, right: 0,
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "space-between",
        padding: "9px 12px 7px",
        zIndex: 1,
      }}>

        <div style={{ textAlign: "center", lineHeight: 1 }}>
          <div style={{
            fontSize: 14, fontWeight: 900, letterSpacing: 4,
            color: ev.accent,
            textShadow: `0 0 14px ${ev.glow}, 0 1px 3px rgba(0,0,0,0.6)`,
          }}>
            ✦ {ev.hanja} ✦
          </div>
          <div style={{
            marginTop: 3,
            display: "flex", alignItems: "center", gap: 6, justifyContent: "center",
          }}>
            <div style={{ flex: 1, height: 1, background: `linear-gradient(to right,transparent,${ev.accent}99)` }} />
            <span style={{ fontSize: 9, color: ev.subColor, letterSpacing: 1, opacity: 0.85 }}>{ev.label}</span>
            <div style={{ flex: 1, height: 1, background: `linear-gradient(to left,transparent,${ev.accent}99)` }} />
          </div>
        </div>

        <div style={{
          width: 72, height: 72, borderRadius: "50%", flexShrink: 0,
          background: `conic-gradient(${ev.accent} 0%, ${ev.subColor} 50%, ${ev.accent} 100%)`,
          padding: 2,
          boxShadow: `0 0 0 2px rgba(0,0,0,0.7), 0 0 18px ${ev.glow}`,
        }}>
          <div style={{
            width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden",
            border: "1.5px solid rgba(0,0,0,0.4)",
          }}>
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            ) : (
              <div style={{
                width: "100%", height: "100%",
                background: "rgba(255,255,255,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28,
              }}>👤</div>
            )}
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <div style={{
            fontSize: 19, fontWeight: 900, color: "white", letterSpacing: 2,
            textShadow: `0 1px 8px rgba(0,0,0,0.6), 0 0 18px ${ev.glow}`,
            lineHeight: 1.1,
          }}>{personName || "이름"}</div>
          {eventDate && (
            <div style={{
              fontSize: 9.5, color: ev.subColor, marginTop: 2,
              opacity: 0.9, letterSpacing: 0.5,
            }}>{eventDate}</div>
          )}
          {message && (
            <div style={{
              fontSize: 9, color: ev.subColor, marginTop: 2,
              opacity: 0.85, lineHeight: 1.4, maxWidth: 210,
            }}>{message}</div>
          )}
        </div>

        <div style={{
          width: "100%", textAlign: "center",
          borderTop: `1px solid ${ev.accent}55`, paddingTop: 5,
        }}>
          {shopInfo.name && (
            <div style={{
              fontSize: 9.5, color: ev.accent, fontWeight: 700,
              letterSpacing: 0.5, lineHeight: 1.3,
            }}>
              🏪 {shopInfo.name}
            </div>
          )}
          {shopInfo.phone && (
            <div style={{
              fontSize: 9.5, color: "white", marginTop: 1.5,
              opacity: 0.9, letterSpacing: 0.3,
            }}>
              ☎ {shopInfo.phone}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

interface MiniLabelProps {
  ev: EventType;
  personName: string;
  eventDate: string;
  message: string;
  shopInfo: { name: string; phone: string };
}

function MiniLabelVisual({ ev, personName, eventDate, message, shopInfo }: MiniLabelProps) {
  return (
    <div style={{
      width: 340, height: 189,
      background: ev.bg,
      position: "relative",
      overflow: "hidden",
      fontFamily: FS,
      boxSizing: "border-box",
    }}>
      {/* 단청 상단/하단 */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }}>
        <DancheongBand height={6} />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 2 }}>
        <DancheongBand height={6} />
      </div>

      {/* 배경 장식 */}
      <div style={{ position: "absolute", right: -15, top: -15, opacity: 0.10, pointerEvents: "none" }}>
        <Chrysanthemum size={110} color={ev.accent} />
      </div>
      <div style={{ position: "absolute", left: -8, bottom: -8, opacity: 0.07, pointerEvents: "none" }}>
        <Peony size={70} color={ev.accent} />
      </div>

      {/* 전체 레이아웃 */}
      <div style={{
        position: "absolute", top: 6, bottom: 6, left: 0, right: 0,
        display: "flex",
        zIndex: 1,
      }}>

        {/* 좌측: 이벤트 세로 띠 */}
        <div style={{
          width: 54,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          borderRight: `1px solid ${ev.accent}44`,
          gap: 5, flexShrink: 0,
          padding: "4px 0",
        }}>
          <div style={{ fontSize: 24 }}>{ev.emoji}</div>
          <div style={{
            fontSize: 11, fontWeight: 900, color: ev.accent,
            letterSpacing: 3,
            writingMode: "vertical-rl" as React.CSSProperties["writingMode"],
            textOrientation: "upright" as React.CSSProperties["textOrientation"],
            textShadow: `0 0 10px ${ev.glow}`,
          }}>{ev.hanja}</div>
        </div>

        {/* 우측: 메인 정보 */}
        <div style={{
          flex: 1,
          display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "6px 14px 6px 12px",
          gap: 3,
        }}>
          {/* 이름 */}
          <div style={{
            fontSize: 24, fontWeight: 900, color: "white", letterSpacing: 3,
            textShadow: `0 0 18px ${ev.glow}, 0 1px 5px rgba(0,0,0,0.7)`,
            lineHeight: 1.1,
          }}>{personName || "이름"}</div>

          {/* 날짜 */}
          {eventDate && (
            <div style={{
              fontSize: 10, color: ev.subColor, opacity: 0.9,
              letterSpacing: 0.5,
            }}>{eventDate}</div>
          )}

          {/* 문구 */}
          {message && (
            <div style={{
              fontSize: 10, color: ev.subColor, opacity: 0.85,
              lineHeight: 1.4,
            }}>{message}</div>
          )}

          {/* 가게 정보 */}
          <div style={{
            marginTop: 5, paddingTop: 5,
            borderTop: `1px solid ${ev.accent}44`,
            display: "flex", flexWrap: "wrap", gap: "3px 10px",
          }}>
            {shopInfo.name && (
              <div style={{
                fontSize: 9.5, color: ev.accent, fontWeight: 700, letterSpacing: 0.3,
              }}>🏪 {shopInfo.name}</div>
            )}
            {shopInfo.phone && (
              <div style={{
                fontSize: 9.5, color: "white", opacity: 0.9,
              }}>☎ {shopInfo.phone}</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

function StickerPaperCard({ format }: { format: StickerFormat }) {
  const [open, setOpen] = useState(false);
  const { lang, t } = useLanguage();
  return (
    <div className="rounded-2xl overflow-hidden border-2 border-blue-200 bg-blue-50">
      <button onClick={() => setOpen(v => !v)}
        className="w-full px-4 py-3 flex items-center justify-between text-left">
        <span className="font-bold text-blue-800 text-sm">🛒 {t("어떤 스티커 용지를 사야 하나요?", "What sticker paper do I need?")}</span>
        <span className="text-blue-400 text-xs font-bold">{open ? t("▲ 닫기", "▲ Close") : t("▼ 보기", "▼ Show")}</span>
      </button>
      {open && (
        <div className="px-4 pb-4 text-sm text-blue-900 leading-relaxed space-y-3 border-t border-blue-200 pt-3">
          {format === "big" ? (
            lang === "ko" ? (
              <>
                <div>
                  <p className="font-bold mb-1">🔵 감사 스티커 (60×60mm 원형)</p>
                  <p>• <strong>폼텍 원형 라벨 60mm</strong> — A4 1장에 12개, 인터넷 구매</p>
                  <p>• <strong>이지글로 원형 50mm</strong> — 다이소·문구점 판매</p>
                  <p className="text-blue-700">→ 네이버쇼핑: "원형 라벨 60mm 스티커 용지" 검색</p>
                  <p>• 또는 일반 A4 스티커 용지 출력 후 가위로 동그랗게 자르기</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🖨️ 추천 프린터</p>
                  <p>• <strong>컬러 잉크젯</strong>: Canon PIXMA / Epson EcoTank</p>
                  <p>• 편의점 복합기 컬러 인쇄도 가능 (1장 400~500원)</p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="font-bold mb-1">🔵 Gift Sticker (60×60mm Round)</p>
                  <p>• <strong>Round sticker label paper 60mm</strong> — 12 per A4 sheet</p>
                  <p className="text-blue-700">→ Search: "round label sticker paper 60mm" on Amazon</p>
                  <p>• Or print on regular A4 sticker paper and cut into circles</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🖨️ Recommended Printer</p>
                  <p>• <strong>Color Inkjet</strong>: Canon PIXMA / Epson EcoTank</p>
                  <p>• A local print shop or office supply store copy machine works too</p>
                </div>
              </>
            )
          ) : (
            lang === "ko" ? (
              <>
                <div>
                  <p className="font-bold mb-1">🏷️ 미니 라벨 (90×50mm 직사각)</p>
                  <p>• <strong>폼텍 LS-3140</strong> — 99.1×42.3mm, A4 1장 14칸</p>
                  <p>• <strong>폼텍 LS-3130</strong> — 105×42.3mm, A4 1장 12칸</p>
                  <p className="text-blue-700">→ 네이버쇼핑: "폼텍 LS-3140" 검색 (약 5,000~8,000원/100장)</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🖨️ 추천 프린터</p>
                  <p>• <strong>컬러 잉크젯</strong>: Canon PIXMA / Epson EcoTank — 컬러 출력</p>
                  <p>• <strong>라벨 전용</strong>: Brother QL-820NWB — 잉크 불필요, 흑백 전용</p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="font-bold mb-1">🏷️ Mini Label (90×50mm Rectangle)</p>
                  <p>• <strong>Avery 5163</strong> — 99.1×42.3mm, 14 per A4 sheet</p>
                  <p>• Any rectangular label around 90×50mm works</p>
                  <p className="text-blue-700">→ Search: "Avery label 99x42mm" on Amazon</p>
                </div>
                <div>
                  <p className="font-bold mb-1">🖨️ Recommended Printer</p>
                  <p>• <strong>Color Inkjet</strong>: Canon PIXMA / Epson EcoTank — color output</p>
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

export default function StickerPage() {
  const router = useRouter();
  const { lang, toggleLang, t } = useLanguage();
  const stickerMobileRef  = useRef<HTMLDivElement>(null);
  const stickerDesktopRef = useRef<HTMLDivElement>(null);
  const miniMobileRef     = useRef<HTMLDivElement>(null);
  const miniDesktopRef    = useRef<HTMLDivElement>(null);

  const [stickerFormat, setStickerFormat] = useState<StickerFormat>("big");
  const [photo, setPhoto]             = useState("");
  const [eventType, setEventType]     = useState<EventType | null>(null);
  const [personName, setPersonName]   = useState("");
  const [eventDate, setEventDate]     = useState("");
  const [message, setMessage]         = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [shopInfo, setShopInfo]       = useState({ name: "", phone: "" });

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("shopInfo") || "{}");
      setShopInfo({ name: s.name || "", phone: s.phone || "" });
    } catch {}
  }, []);

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => { setPhoto(ev.target?.result as string); setShowPreview(false); };
    reader.readAsDataURL(file);
  };

  const handleMake = () => {
    if (stickerFormat === "big" && !photo) { alert(t("사진을 먼저 선택해주세요!", "Please select a photo first!")); return; }
    if (!eventType)  { alert(t("행사 종류를 선택해주세요!", "Please select an event type!")); return; }
    if (!personName) { alert(t("이름을 입력해주세요!", "Please enter a name!")); return; }
    setShowPreview(true);
    const mobileRef = stickerFormat === "big" ? stickerMobileRef : miniMobileRef;
    setTimeout(() => mobileRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const getActiveRef = (isMobile: boolean) => {
    if (stickerFormat === "big") return isMobile ? stickerMobileRef : stickerDesktopRef;
    return isMobile ? miniMobileRef : miniDesktopRef;
  };

  const handleDownload = async () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const el = getActiveRef(isMobile).current;
    if (!el) return;
    setDownloading(true);
    try {
      await document.fonts.ready;
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(el, { scale: 3, useCORS: true, allowTaint: true });
      const link = document.createElement("a");
      const label = stickerFormat === "big" ? t("스티커", "sticker") : t("미니라벨", "mini-label");
      link.download = `${label}_${personName}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch {
      alert("저장 중 오류가 났어요. 스크린샷으로 저장해주세요!");
    } finally {
      setDownloading(false);
    }
  };

  const buildA4Sheet = async (): Promise<HTMLCanvasElement | null> => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const el = getActiveRef(isMobile).current;
    if (!el) return null;
    await document.fonts.ready;
    const html2canvas = (await import("html2canvas")).default;
    const stickerCanvas = await html2canvas(el, { scale: 3, useCORS: true, allowTaint: true });
    const SW = stickerCanvas.width;
    const SH = stickerCanvas.height;
    const A4W = Math.round(794 * 3);
    const A4H = Math.round(1123 * 3);
    const sheet = document.createElement("canvas");
    sheet.width = A4W; sheet.height = A4H;
    const ctx = sheet.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, A4W, A4H);
    const isMini = stickerFormat === "mini";
    const COLS = isMini ? 2 : 3;
    const ROWS = isMini ? 5 : 3;
    const GAP  = isMini ? 30 : 24;
    const totalW = COLS * SW + (COLS - 1) * GAP;
    const totalH = ROWS * SH + (ROWS - 1) * GAP;
    const startX = Math.round((A4W - totalW) / 2);
    const startY = Math.round((A4H - totalH) / 2);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        ctx.drawImage(stickerCanvas, startX + c * (SW + GAP), startY + r * (SH + GAP), SW, SH);
      }
    }
    ctx.font = "36px Arial";
    ctx.fillStyle = "#aaa";
    ctx.textAlign = "center";
    const count = COLS * ROWS;
    const size = isMini ? "90×50mm" : "60×60mm";
    ctx.fillText(`${lang === "ko" ? eventType?.label : eventType?.labelEn} ${isMini ? t("미니라벨", "Mini Label") : t("스티커", "Sticker")} · ${personName} · ${size} × ${count}${t("장", "")} · A4`, A4W / 2, A4H - 40);
    return sheet;
  };

  const handlePrintSheet = async () => {
    setDownloading(true);
    try {
      const sheet = await buildA4Sheet();
      if (!sheet) return;
      const isMini = stickerFormat === "mini";
      const link = document.createElement("a");
      link.download = `${isMini ? t("미니라벨시트", "mini-label-sheet") : t("스티커시트", "sticker-sheet")}_${personName}.png`;
      link.href = sheet.toDataURL("image/png");
      link.click();
    } catch {
      alert("저장 중 오류가 났어요. 스크린샷으로 저장해주세요!");
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = async () => {
    setDownloading(true);
    try {
      const sheet = await buildA4Sheet();
      if (!sheet) return;
      const imgUrl = sheet.toDataURL("image/png");
      const isMini = stickerFormat === "mini";
      const win = window.open("", "_blank");
      if (!win) { alert(t("팝업이 차단됐어요.\n주소창 오른쪽 팝업 차단 아이콘을 눌러 허용해주세요.", "Pop-up blocked.\nPlease allow pop-ups for this site and try again.")); return; }
      win.document.write(`<!DOCTYPE html><html><head><title>${isMini ? t("미니라벨", "Mini Label") : t("스티커", "Sticker")} ${t("인쇄", "Print")}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:#fff}
img{display:block;width:100%;height:auto}
@media print{@page{margin:0;size:A4 portrait}img{width:210mm;height:297mm;object-fit:contain}}</style></head>
<body><img src="${imgUrl}">
<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script>
</body></html>`);
      win.document.close();
    } catch {
      alert("오류가 났어요. A4 시트 저장 후 직접 인쇄해주세요!");
    } finally {
      setDownloading(false);
    }
  };

  const ev = eventType;
  const canDownload = stickerFormat === "big"
    ? !!photo && !!ev && !!personName
    : !!ev && !!personName;

  const sheetLabel = stickerFormat === "mini"
    ? t("🖨️ A4 시트 저장 (10장)", "🖨️ Save A4 Sheet (10)")
    : t("🖨️ A4 시트 저장 (9장)", "🖨️ Save A4 Sheet (9)");

  const downloadLabel = stickerFormat === "mini"
    ? t("💾 미니라벨 1장 저장", "💾 Save Mini Label")
    : t("💾 스티커 1장 저장", "💾 Save Sticker");

  const renderVisual = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (!ev) return null;
    if (stickerFormat === "big") {
      return (
        <div ref={ref} style={{ width: 240, height: 240 }}>
          <StickerVisual ev={ev} photo={photo} personName={personName}
            eventDate={eventDate} message={message} shopInfo={shopInfo} />
        </div>
      );
    }
    return (
      <div ref={ref} style={{ width: 340, height: 189 }}>
        <MiniLabelVisual ev={ev} personName={personName}
          eventDate={eventDate} message={message} shopInfo={shopInfo} />
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen">

      {/* 헤더 */}
      <header style={{ background: "linear-gradient(135deg,#6B1229,#3D0A18)" }}
        className="text-white px-6 py-5 flex items-center gap-3">
        <button onClick={() => router.back()} className="text-white/80 hover:text-white">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold">🎀 {t("스티커 만들기", "Make Stickers")}</h1>
        <button onClick={toggleLang}
          className="ml-auto bg-white/20 hover:bg-white/30 rounded-full px-3 py-1 text-xs font-bold transition-colors">
          {lang === "ko" ? "🇺🇸 EN" : "🇰🇷 한국어"}
        </button>
        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
          {stickerFormat === "big" ? "60×60mm" : "90×50mm"}
        </span>
      </header>

      <div className="flex-1 grid md:grid-cols-[1fr_400px]">

        {/* ── 왼쪽: 폼 ── */}
        <main className="p-5 flex flex-col gap-5 pb-12">

          {/* 종류 선택 탭 */}
          <div className="flex rounded-2xl bg-gray-100 p-1 gap-1">
            <button
              onClick={() => { setStickerFormat("big"); setShowPreview(false); }}
              className="flex-1 py-3 rounded-xl font-bold text-sm transition-all leading-tight"
              style={{
                background: stickerFormat === "big" ? "#6B1229" : "transparent",
                color: stickerFormat === "big" ? "white" : "#6b7280",
              }}>
              🎀 {t("감사 스티커", "Gift Sticker")}<br />
              <span className="font-normal text-xs opacity-75">{t("60×60mm · 원형 · 사진 포함", "60×60mm · Round · With Photo")}</span>
            </button>
            <button
              onClick={() => { setStickerFormat("mini"); setShowPreview(false); }}
              className="flex-1 py-3 rounded-xl font-bold text-sm transition-all leading-tight"
              style={{
                background: stickerFormat === "mini" ? "#6B1229" : "transparent",
                color: stickerFormat === "mini" ? "white" : "#6b7280",
              }}>
              🏷️ {t("미니 라벨", "Mini Label")}<br />
              <span className="font-normal text-xs opacity-75">{t("90×50mm · 선물봉투용", "90×50mm · Gift Bag Tag")}</span>
            </button>
          </div>

          {/* ① 사진 — 감사 스티커 전용 */}
          {stickerFormat === "big" && (
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="font-bold text-gray-700 mb-3 text-lg">① {t("인물 사진 선택", "Select Photo")}</p>
              <div className={`w-full rounded-2xl border-4 border-dashed py-6 text-center transition-all relative ${
                photo ? "border-red-300 bg-red-50" : "border-gray-300 bg-white"
              }`}>
                <input
                  type="file" accept="image/*" onChange={handlePhoto}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer" }}
                />
                {photo ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo} alt="" className="w-24 h-24 object-cover rounded-full mx-auto mb-2 border-4 border-red-300 shadow-lg" />
                    <p className="text-red-500 font-medium">✅ {t("사진 선택됨 (누르면 변경)", "Photo selected (tap to change)")}</p>
                  </>
                ) : (
                  <>
                    <div className="text-4xl mb-2">🤳</div>
                    <p className="text-gray-500 font-medium">{t("사진 선택 (카메라/앨범)", "Select Photo (Camera/Gallery)")}</p>
                    <p className="text-gray-400 text-sm mt-1">{t("얼굴이 잘 보이는 사진 추천", "A clear face photo works best")}</p>
                  </>
                )}
              </div>
            </div>
          )}

          {/* ② 행사 */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <p className="font-bold text-gray-700 mb-3 text-lg">
              {stickerFormat === "big" ? "②" : "①"} {t("행사 종류 선택", "Select Event Type")}
            </p>
            <div className="grid grid-cols-4 gap-2">
              {EVENT_TYPES.map((ev) => (
                <button key={ev.key}
                  onClick={() => { setEventType(ev); setShowPreview(false); }}
                  className="rounded-xl py-3 text-center transition-all active:scale-90"
                  style={{
                    background: eventType?.key === ev.key ? "#6B1229" : "#fff",
                    border: `2px solid ${eventType?.key === ev.key ? "#6B1229" : "#e5e7eb"}`,
                    color: eventType?.key === ev.key ? "white" : "#374151",
                  }}>
                  <div className="text-2xl">{ev.emoji}</div>
                  <div className="text-xs font-bold mt-1">{lang === "ko" ? ev.label : ev.labelEn}</div>
                </button>
              ))}
            </div>
          </div>

          {/* ③ 텍스트 */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <p className="font-bold text-gray-700 mb-3 text-lg">
              {stickerFormat === "big" ? "③" : "②"} {t("이름 · 날짜 · 문구", "Name · Date · Message")}
            </p>
            <div className="flex flex-col gap-3">
              <input type="text" placeholder={t("이름 (예: 홍길동)", "Name (e.g. John)")} value={personName}
                onChange={(e) => { setPersonName(e.target.value); }}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:border-red-400 focus:outline-none bg-white" />
              <input type="text" placeholder={t("날짜 (예: 2025년 6월 5일)", "Date (e.g. June 5, 2025)")} value={eventDate}
                onChange={(e) => { setEventDate(e.target.value); }}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:border-red-400 focus:outline-none bg-white" />
              <input type="text" placeholder={t("짧은 문구 (예: 건강하게 자라렴 ♡)", "Short message (e.g. Grow up healthy ♡)")} value={message}
                onChange={(e) => { setMessage(e.target.value); }}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:border-red-400 focus:outline-none bg-white" />
            </div>
          </div>

          {/* 가게 정보 확인 */}
          {(shopInfo.name || shopInfo.phone) && (
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3 flex items-center gap-3">
              <span className="text-xl">🏪</span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-amber-800 truncate">{shopInfo.name}</div>
                <div className="text-xs text-amber-700">{shopInfo.phone}</div>
              </div>
              <button onClick={() => router.push("/settings")} className="text-xs text-amber-600 underline shrink-0">{t("수정", "Edit")}</button>
            </div>
          )}

          {/* 만들기 버튼 — 모바일 전용 */}
          <button onClick={handleMake}
            className="w-full md:hidden text-white font-bold text-xl py-5 rounded-2xl shadow-lg active:scale-95 transition-all"
            style={{ background: "linear-gradient(135deg,#6B1229,#C9184A)" }}>
            {stickerFormat === "big" ? t("🎀 스티커 만들기!", "🎀 Make Sticker!") : t("🏷️ 미니 라벨 만들기!", "🏷️ Make Mini Label!")}
          </button>

          {/* 모바일 미리보기 */}
          {showPreview && ev && (
            <div className="mt-2 md:hidden">
              <p className="font-bold text-gray-700 mb-4 text-center text-lg">✨ {stickerFormat === "big" ? t("완성된 스티커", "Your Sticker") : t("완성된 미니 라벨", "Your Mini Label")}</p>
              <div className="flex justify-center overflow-x-auto">
                {stickerFormat === "big" ? (
                  <div ref={stickerMobileRef} style={{ width: 240, height: 240, flexShrink: 0 }}>
                    <StickerVisual ev={ev} photo={photo} personName={personName}
                      eventDate={eventDate} message={message} shopInfo={shopInfo} />
                  </div>
                ) : (
                  <div ref={miniMobileRef} style={{ width: 340, height: 189, flexShrink: 0 }}>
                    <MiniLabelVisual ev={ev} personName={personName}
                      eventDate={eventDate} message={message} shopInfo={shopInfo} />
                  </div>
                )}
              </div>
              <p className="text-center text-xs text-gray-400 mt-3">
                {stickerFormat === "big"
                  ? <>{t("실제 인쇄 크기:", "Print size:")} <strong>60mm × 60mm</strong> · {t("A4 한 장에 9개 인쇄 가능", "9 per A4 sheet")}</>
                  : <>{t("실제 인쇄 크기:", "Print size:")} <strong>90mm × 50mm</strong> · {t("A4 한 장에 10개 인쇄 가능", "10 per A4 sheet")}</>
                }
              </p>
              <button onClick={handlePrint} disabled={downloading}
                className="w-full mt-4 text-white font-bold text-xl py-5 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-60"
                style={{ background: "linear-gradient(135deg,#6B1229,#C9184A)" }}>
                {downloading ? t("⏳ 준비 중...", "⏳ Preparing...") : t("🖨️ A4 시트 바로 인쇄하기", "🖨️ Print A4 Sheet Now")}
              </button>
              <button onClick={handlePrintSheet} disabled={downloading}
                className="w-full mt-2 text-white font-bold text-lg py-4 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-60"
                style={{ background: "linear-gradient(135deg,#7C2D12,#B45309)" }}>
                {downloading ? t("⏳ 저장 중...", "⏳ Saving...") : sheetLabel}
              </button>
              <button onClick={handleDownload} disabled={downloading}
                className="w-full mt-1 font-bold text-base py-3 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-60 bg-gray-700 text-white">
                {downloading ? t("⏳ 저장 중...", "⏳ Saving...") : downloadLabel}
              </button>
              <StickerPaperCard format={stickerFormat} />
              <p className="text-center text-gray-400 text-xs">
                {t("저장 후 편의점·인쇄소에서 인쇄하거나 카톡으로 공유하세요!", "Save → print at a copy shop or share via messaging!")}
              </p>
            </div>
          )}

        </main>

        {/* ── 오른쪽: 데스크탑 실시간 미리보기 ── */}
        <aside className="hidden md:flex flex-col items-center gap-5 sticky top-0 h-screen overflow-y-auto bg-gray-50 border-l border-gray-200 p-8">
          <div className="text-center">
            <p className="font-bold text-gray-700 text-lg">{t("실시간 미리보기", "Live Preview")}</p>
            <p className="text-xs text-gray-400 mt-1">{t("입력하면 바로 적용돼요", "Updates as you type")}</p>
          </div>

          {ev ? (
            <>
              <div className="overflow-x-auto flex justify-center w-full">
                {renderVisual(stickerFormat === "big" ? stickerDesktopRef : miniDesktopRef)}
              </div>
              <p className="text-center text-xs text-gray-500">
                {stickerFormat === "big"
                  ? <>{t("실제 인쇄 크기:", "Print size:")} <strong>60mm × 60mm</strong><br />{t("A4 한 장에 9개 인쇄 가능", "9 per A4 sheet")}</>
                  : <>{t("실제 인쇄 크기:", "Print size:")} <strong>90mm × 50mm</strong><br />{t("A4 한 장에 10개 인쇄 가능", "10 per A4 sheet")}</>
                }
              </p>
              <button onClick={handlePrint} disabled={!canDownload || downloading}
                className="w-full text-white font-bold text-lg py-4 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-40"
                style={{ background: canDownload ? "linear-gradient(135deg,#6B1229,#C9184A)" : "#e5e7eb", color: canDownload ? "white" : "#9ca3af" }}>
                {downloading ? t("⏳ 준비 중...", "⏳ Preparing...") : t("🖨️ A4 시트 바로 인쇄하기", "🖨️ Print A4 Sheet Now")}
              </button>
              <button onClick={handlePrintSheet} disabled={!canDownload || downloading}
                className="w-full font-bold text-base py-3 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-40"
                style={{ background: canDownload ? "linear-gradient(135deg,#7C2D12,#B45309)" : "#e5e7eb", color: canDownload ? "white" : "#9ca3af" }}>
                {downloading ? t("⏳ 저장 중...", "⏳ Saving...") : sheetLabel}
              </button>
              <button onClick={handleDownload} disabled={!canDownload || downloading}
                className="w-full font-bold text-sm py-3 rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-40 bg-gray-700 text-white">
                {downloading ? t("⏳ 저장 중...", "⏳ Saving...") : downloadLabel}
              </button>
              {!canDownload && (
                <p className="text-center text-gray-400 text-xs -mt-2">
                  {stickerFormat === "big" && !photo ? t("① 사진을 먼저 선택해주세요", "① Please select a photo first") : !personName ? t("이름을 입력해주세요", "Please enter a name") : ""}
                </p>
              )}
              <StickerPaperCard format={stickerFormat} />
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <div className="text-7xl">{stickerFormat === "big" ? "🎀" : "🏷️"}</div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {t("왼쪽에서 행사 종류를 선택하면 미리보기가 나타나요", "Select an event type on the left to see the preview")}
              </p>
            </div>
          )}
        </aside>

      </div>
    </div>
  );
}
