import { ImageResponse } from "next/og";
import { profile, currentlyBuilding } from "@/lib/data";

export const runtime = "edge";

export const alt = "Suraj Khonde · Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#08090a",
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 85% 0%, rgba(52, 211, 153, 0.18), transparent 60%), radial-gradient(ellipse 40% 60% at 10% 100%, rgba(52, 211, 153, 0.10), transparent 60%)",
          display: "flex",
          flexDirection: "column",
          padding: "64px 80px",
          color: "#e8ecef",
          fontFamily: "monospace",
        }}
      >
        {/* top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#8a8f96",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              background: "linear-gradient(160deg, #34d399, #059669)",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#08090a",
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            SK
          </div>
          <span style={{ color: "#e8ecef" }}>{profile.name}</span>
          <span style={{ color: "#2f3338" }}>·</span>
          <span>Portfolio</span>
        </div>

        {/* name + role */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 96,
            flex: 1,
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#34d399",
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span>›</span>
            <span>{profile.role}</span>
            <span style={{ color: "#2f3338" }}>·</span>
            <span style={{ color: "#8a8f96" }}>Backend-first</span>
          </div>
          <div
            style={{
              fontSize: 132,
              fontStyle: "italic",
              fontWeight: 400,
              lineHeight: 1,
              letterSpacing: "-0.02em",
              color: "#e8ecef",
              display: "flex",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 26,
              lineHeight: 1.45,
              color: "#8a8f96",
              maxWidth: 920,
              display: "flex",
            }}
          >
            Node.js · TypeScript · AWS · Docker · CI/CD
          </div>
        </div>

        {/* bottom shipping pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "16px 22px",
            border: "1px solid rgba(52, 211, 153, 0.35)",
            background:
              "linear-gradient(180deg, rgba(52, 211, 153, 0.10), rgba(52, 211, 153, 0.02))",
            borderRadius: 6,
            alignSelf: "flex-start",
            fontSize: 20,
            color: "#a7f3d0",
            letterSpacing: "0.10em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#34d399",
              boxShadow: "0 0 0 4px rgba(52, 211, 153, 0.25)",
            }}
          />
          <span>Currently shipping</span>
          <span style={{ color: "#2f3338" }}>·</span>
          <span style={{ color: "#ecfdf5", fontWeight: 700 }}>
            {currentlyBuilding.name}
          </span>
          <span style={{ color: "#50555c", fontSize: 16 }}>pilooopu.shop</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
