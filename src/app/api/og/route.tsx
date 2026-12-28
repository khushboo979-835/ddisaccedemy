import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title =
    searchParams.get("title") || "Best AI & Digital Marketing Course in Patna";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F8FAFF",
          padding: "60px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(0,87,231,0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(2,132,199,0.18), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              backgroundColor: "#0057E7",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            D
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "24px", fontWeight: 800, color: "#0F172A" }}>
              DDIS ACADEMY
            </span>
            <span style={{ fontSize: "14px", fontWeight: 700, color: "#0057E7" }}>
              AI &amp; DIGITAL MARKETING • PATNA, BIHAR
            </span>
          </div>
        </div>

        <div
          style={{
            fontSize: "54px",
            fontWeight: 800,
            color: "#0F172A",
            lineHeight: 1.12,
            maxWidth: "960px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #D9E5F7",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#475569",
            fontWeight: 600,
          }}
        >
          <span>Live Projects • Internship • 100% Placement Support</span>
          <span style={{ color: "#0057E7", fontWeight: 800 }}>www.ddisacademy.com</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
