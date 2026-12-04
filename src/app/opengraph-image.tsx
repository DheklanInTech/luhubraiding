import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — hair braiding in ${site.location.city}, ${site.location.regionName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when the site is shared on social media or in messages. */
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
          padding: "72px 80px",
          background: "#373d25",
          color: "#edebe8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, textTransform: "uppercase", color: "#dbd0bf" }}>
          {site.location.city}, {site.location.regionName}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, lineHeight: 1, letterSpacing: -4 }}>{site.name}</div>
          <div style={{ fontSize: 44, marginTop: 24, color: "#dbd0bf" }}>
            Knotless, box, boho &amp; crochet braids · kids&apos; styles
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
          <span>{site.tagline}</span>
          <span>{site.url.replace("https://", "")}</span>
        </div>
      </div>
    ),
    size,
  );
}
