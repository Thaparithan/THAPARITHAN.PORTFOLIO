import { ImageResponse } from "next/og";

export const alt =
  "Thangavel Thaparithan (Zynor) — Full-Stack Software Engineer, Android & AI Portfolio";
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
          padding: "52px 66px",
          backgroundColor: "#050814",
          backgroundImage:
            "radial-gradient(circle at 14% 18%, rgba(0,229,255,0.22), transparent 44%), radial-gradient(circle at 86% 80%, rgba(124,58,237,0.26), transparent 46%), radial-gradient(circle at 60% 10%, rgba(16,185,129,0.12), transparent 38%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand + Status Row */}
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
              gap: "16px",
            }}
          >
            {/* Geometric ZYNOR Parallel-Track Emblem */}
            <div
              style={{
                width: "58px",
                height: "58px",
                borderRadius: "15px",
                border: "1.5px solid rgba(0,229,255,0.5)",
                background: "rgba(9,14,33,0.9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
                <path
                  d="M10 12H44C50 12 52 18 48 23L34 37"
                  stroke="#F8FAFC"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 20H37L27 30"
                  stroke="#00E5FF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M54 52H20C14 52 12 46 16 41L30 27"
                  stroke="#F8FAFC"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M49 44H27L37 34"
                  stroke="#A78BFA"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "20px",
                  letterSpacing: "6px",
                  color: "#00E5FF",
                  fontWeight: 800,
                }}
              >
                ZYNOR
              </span>
              <span style={{ fontSize: "13px", color: "#94A3B8" }}>
                Zenith · Yielding · Next-Gen · Optimization · Revolution
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(16,185,129,0.5)",
              background: "rgba(16,185,129,0.14)",
              color: "#6EE7B7",
              fontSize: "15px",
              fontWeight: 700,
            }}
          >
            HND Completed · Waiting for Final Results
          </div>
        </div>

        {/* Center Hero Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              letterSpacing: "-2px",
              lineHeight: 1.04,
              color: "#F8FAFC",
            }}
          >
            THANGAVEL THAPARITHAN
          </div>
          <div style={{ fontSize: "27px", color: "#00E5FF", fontWeight: 700 }}>
            Full-Stack Software Engineer · Android · AI Tools · Data Research
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "6px",
            }}
          >
            {[
              "ZYNOR-humanize",
              "Z-editz",
              "Z Scan (Kotlin)",
              "Z-EXAM",
              "SPSS Security Research",
            ].map((item) => (
              <div
                key={item}
                style={{
                  padding: "8px 16px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "rgba(15,23,42,0.85)",
                  color: "#E2E8F0",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Metadata Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "20px",
            fontSize: "17px",
            color: "#CBD5E1",
          }}
        >
          <span style={{ color: "#00E5FF", fontWeight: 700 }}>thaparithan.com</span>
          <span>Batticaloa, Sri Lanka · github.com/Thaparithan</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
