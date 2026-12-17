import { ImageResponse } from "next/og";

export const alt =
  "Thangavel Thaparithan — Software Engineer & Full-Stack Developer";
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
          backgroundColor: "#09090B",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.05), transparent 55%)",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Identity & Status Row */}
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
                width: "52px",
                height: "52px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.14)",
                background: "#141418",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="30" height="30" viewBox="0 0 64 64" fill="none">
                <path
                  d="M10 12H44C50 12 52 18 48 23L34 37"
                  stroke="#FAFAFA"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 20H37L27 30"
                  stroke="#A1A1AA"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M54 52H20C14 52 12 46 16 41L30 27"
                  stroke="#FAFAFA"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M49 44H27L37 34"
                  stroke="#3B82F6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "18px",
                  letterSpacing: "1.5px",
                  color: "#FAFAFA",
                  fontWeight: 700,
                }}
              >
                T. THAPARITHAN
              </span>
              <span style={{ fontSize: "14px", color: "#7C7C87" }}>
                Zynor · Software Engineering
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.12)",
              background: "#141418",
              color: "#B4B4BD",
              fontSize: "15px",
              fontWeight: 500,
            }}
          >
            HND Completed · Waiting for Final Results
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              letterSpacing: "-2.2px",
              lineHeight: 1.06,
              color: "#FAFAFA",
            }}
          >
            Thangavel Thaparithan
          </div>
          <div style={{ fontSize: "26px", color: "#B4B4BD", fontWeight: 500 }}>
            Software Engineer · Full-Stack Web, Android &amp; Applied AI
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
                  padding: "7px 15px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "#141418",
                  color: "#E4E4E7",
                  fontSize: "15px",
                  fontWeight: 500,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "22px",
            fontSize: "16px",
            color: "#7C7C87",
          }}
        >
          <span style={{ color: "#3B82F6", fontWeight: 600 }}>thaparithan.com</span>
          <span>Batticaloa, Sri Lanka · github.com/Thaparithan</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
