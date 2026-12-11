import { ImageResponse } from "next/og";

export const alt = "Thangavel Thaparithan — Interactive 3D Developer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          backgroundColor: "#050814",
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(0,229,255,0.22), transparent 46%), radial-gradient(circle at 82% 80%, rgba(124,58,237,0.26), transparent 48%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                border: "1px solid rgba(0,229,255,0.45)",
                background: "rgba(0,229,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              TT.
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "16px", letterSpacing: "4px", color: "#00E5FF" }}>
                ZYNOR CREATION
              </span>
              <span style={{ fontSize: "13px", color: "#94A3B8" }}>
                Z-Series Builder · Batticaloa, Sri Lanka
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(16,185,129,0.45)",
              background: "rgba(16,185,129,0.12)",
              color: "#6EE7B7",
              fontSize: "15px",
              fontWeight: 600,
            }}
          >
            16/16 HND Modules Completed
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 800,
              letterSpacing: "-2px",
              lineHeight: 1.05,
            }}
          >
            THANGAVEL THAPARITHAN
          </div>
          <div style={{ fontSize: "28px", color: "#00E5FF", fontWeight: 600 }}>
            &ldquo;Building Technology. Creating Possibilities.&rdquo;
          </div>
          <div style={{ fontSize: "21px", color: "#94A3B8", maxWidth: "940px" }}>
            Software Engineering Graduate-Level HND Candidate · Full-Stack Web, Android &amp; AI
            Tool Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "22px",
            fontSize: "16px",
            color: "#94A3B8",
          }}
        >
          <span>thaparithan.com</span>
          <span>EN | தமிழ் · github.com/Thaparithan</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
