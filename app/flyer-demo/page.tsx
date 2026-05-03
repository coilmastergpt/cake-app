export default function FlyerDemo() {
  const shopName = "행복한 케이크 & 떡";
  const phone = "010-1234-5678";
  const address = "서울시 마포구 홍대입구역 5번출구 도보 3분";
  const kakao = "happycake2024";
  const headline = "이번 주 특가! 봄 케이크 & 떡 대전";
  const message = "신선한 재료로 매일 직접 만드는 케이크와 떡!\n백일·돌·환갑·생일 주문 제작 가능합니다.\n예약은 전화 또는 카카오톡으로 문의해 주세요.";
  const price = "케이크 35,000원부터 · 2개 주문시 10% 할인";

  const samplePhotos = [
    { emoji: "🎂", label: "딸기 케이크", bg: "linear-gradient(135deg,#f9a8d4,#fce7f3)" },
    { emoji: "🍯", label: "꿀 떡 세트", bg: "linear-gradient(135deg,#fde68a,#fef3c7)" },
    { emoji: "🌸", label: "봄 한과 모둠", bg: "linear-gradient(135deg,#a5f3fc,#e0f2fe)" },
    { emoji: "🎁", label: "선물 세트", bg: "linear-gradient(135deg,#bbf7d0,#dcfce7)" },
  ];

  return (
    <div style={{ background: "#e5e7eb", minHeight: "100vh", display: "flex", justifyContent: "center", padding: "24px 0", fontFamily: "'Apple SD Gothic Neo','Malgun Gothic',Arial,sans-serif" }}>
      <div style={{ width: "100%", maxWidth: "440px", background: "#fff8f0", overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.18)" }}>

        {/* ── 헤더 */}
        <div style={{ background: "linear-gradient(160deg,#7b1c35 0%,#b5294c 50%,#c9184a 100%)", padding: "32px 24px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-30px", left: "-30px", width: "120px", height: "120px", borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
          <div style={{ position: "absolute", bottom: "-20px", right: "-20px", width: "100px", height: "100px", borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
          <div style={{ fontSize: "12px", color: "#f9a8c9", letterSpacing: "5px", marginBottom: "8px" }}>✦ CAKE &amp; TTEOK ✦</div>
          <div style={{ fontSize: "30px", fontWeight: 900, color: "white", letterSpacing: "2px", textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>{shopName}</div>
          <div style={{ marginTop: "10px", display: "inline-block", background: "rgba(255,255,255,0.15)", borderRadius: "20px", padding: "5px 18px", color: "#fce7f3", fontSize: "12px", letterSpacing: "2px" }}>
            주문제작 케이크 · 한과 · 떡
          </div>
        </div>

        {/* 금 라인 */}
        <div style={{ height: "4px", background: "linear-gradient(90deg,#c9a84c,#f0d080,#c9a84c)" }} />

        {/* ── 사진 2×2 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px", position: "relative" }}>
          {samplePhotos.map((p, i) => (
            <div key={i} style={{ height: "165px", background: p.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ background: "rgba(255,255,255,0.88)", borderRadius: "12px", padding: "12px 18px", textAlign: "center" }}>
                <div style={{ fontSize: "28px" }}>{p.emoji}</div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#7b1c35", marginTop: "4px" }}>{p.label}</div>
              </div>
            </div>
          ))}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "55px", background: "linear-gradient(to top,rgba(123,28,53,0.35),transparent)" }} />
        </div>

        {/* ── 홍보 문구 */}
        <div style={{ padding: "22px 24px 18px", background: "#fff8f0" }}>
          <div style={{ fontSize: "22px", fontWeight: 900, color: "#7b1c35", textAlign: "center", letterSpacing: "1px", marginBottom: "10px" }}>
            {headline}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "4px 8px" }}>
            <div style={{ flex: 1, height: "1px", background: "#d4af37" }} />
            <span style={{ color: "#d4af37", fontSize: "14px" }}>✦</span>
            <span style={{ color: "#d4af37", fontSize: "10px" }}>✦</span>
            <span style={{ color: "#d4af37", fontSize: "14px" }}>✦</span>
            <div style={{ flex: 1, height: "1px", background: "#d4af37" }} />
          </div>
          <div style={{ fontSize: "14px", color: "#4a3728", lineHeight: "1.9", textAlign: "center", margin: "14px 0", whiteSpace: "pre-line" }}>
            {message}
          </div>
          <div style={{ textAlign: "center", marginTop: "14px" }}>
            <div style={{ display: "inline-block", background: "linear-gradient(135deg,#b5294c,#c9184a)", color: "white", fontSize: "16px", fontWeight: 800, padding: "10px 24px", borderRadius: "50px", boxShadow: "0 4px 14px rgba(181,41,76,0.38)", letterSpacing: "0.5px" }}>
              {price}
            </div>
          </div>
        </div>

        {/* 금 라인 */}
        <div style={{ height: "3px", background: "linear-gradient(90deg,#c9a84c,#f0d080,#c9a84c)" }} />

        {/* ── 연락처 */}
        <div style={{ background: "linear-gradient(160deg,#2c1a0e 0%,#3d2314 100%)", padding: "22px 24px" }}>
          <div style={{ fontSize: "11px", color: "#c9a84c", letterSpacing: "3px", textAlign: "center", marginBottom: "16px" }}>✦  CONTACT  ✦</div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "12px" }}>
            <div style={{ background: "#b5294c", borderRadius: "50%", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0 }}>📞</div>
            <span style={{ fontSize: "24px", fontWeight: 800, letterSpacing: "1px", color: "white" }}>{phone}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "10px" }}>
            <div style={{ background: "#f9d900", borderRadius: "50%", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0 }}>💬</div>
            <span style={{ fontSize: "16px", color: "#f9d900", fontWeight: 700 }}>카카오톡 ID: {kakao}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "8px" }}>
            <span style={{ fontSize: "14px" }}>📍</span>
            <span style={{ fontSize: "13px", color: "#d1c5be", lineHeight: "1.6", textAlign: "center" }}>{address}</span>
          </div>

          <div style={{ marginTop: "18px", borderTop: "1px solid rgba(201,168,76,0.3)", paddingTop: "13px", textAlign: "center", fontSize: "11px", color: "rgba(201,168,76,0.7)", letterSpacing: "2px" }}>
            당일 제작 · 정성을 담아 만듭니다
          </div>
        </div>

      </div>
    </div>
  );
}
