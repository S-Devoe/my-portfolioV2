import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0b0c",
          color: "#f2f1ec",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 4, color: "#8d8c86" }}>
          {profile.role.toUpperCase()} / LAGOS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 800, lineHeight: 0.92, letterSpacing: -7 }}>
            Lagbalu
          </div>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 800, lineHeight: 0.92, letterSpacing: -7 }}>
            Lateef<span style={{ color: "#2dd4bf" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#8d8c86", marginTop: 34 }}>
            Also known as Deevoe. Web apps, APIs and realtime systems with TypeScript and Go.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
