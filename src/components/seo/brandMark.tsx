import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * The "lu" brand mark as a square PNG: linen Bodoni Moda on moss, the same
 * pairing as the site's wordmark. Used for the favicon and home-screen icons.
 * The font file holds only the glyphs "l" and "u" (Bodoni Moda, SIL Open Font License).
 */
export async function brandMark(size: number) {
  const font = await readFile(join(process.cwd(), "src/assets/fonts/bodoni-moda-600-lu.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#373d25",
          color: "#edebe8",
          fontFamily: "Bodoni Moda",
          fontSize: size * 0.72,
          letterSpacing: -size * 0.03,
        }}
      >
        lu
      </div>
    ),
    {
      width: size,
      height: size,
      fonts: [{ name: "Bodoni Moda", data: font, weight: 600, style: "normal" }],
    },
  );
}
