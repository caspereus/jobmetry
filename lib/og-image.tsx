import { ImageResponse } from "next/og";

export const ogImageSize = {
  width: 1200,
  height: 630,
} as const;

export const ogImageContentType = "image/png";

async function loadGoogleFont(font: string, weight: number) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${font}:wght@${weight}&display=swap`,
    {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
    },
  ).then((response) => response.text());

  const resource = css.match(
    /src: url\((.+)\) format\('(?:opentype|truetype)'\)/,
  );

  if (!resource?.[1]) {
    throw new Error(`Failed to load font data for ${font}`);
  }

  const response = await fetch(resource[1]);
  if (!response.ok) {
    throw new Error(`Failed to load font data for ${font}`);
  }

  return response.arrayBuffer();
}

type OgImageOptions = {
  title: string;
  description?: string;
  label?: string;
};

export async function createOgImage({
  title,
  description,
  label,
}: OgImageOptions) {
  const [soraBold, interMedium] = await Promise.all([
    loadGoogleFont("Sora", 700),
    loadGoogleFont("Inter", 500),
  ]);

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
          background:
            "linear-gradient(135deg, #fcfcfc 0%, #f4f7fb 48%, #f8f6f2 100%)",
          color: "#171717",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            left: -80,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "rgba(66, 100, 180, 0.14)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -100,
            bottom: -140,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "rgba(180, 160, 120, 0.16)",
            filter: "blur(90px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(23, 23, 23, 0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            opacity: 0.35,
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            position: "relative",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "linear-gradient(135deg, #2bb8d9 0%, #8b5cf6 100%)",
            }}
          />
          <div
            style={{
              fontFamily: "Sora",
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "-0.04em",
            }}
          >
            jobmetry
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            maxWidth: 920,
            position: "relative",
          }}
        >
          {label ? (
            <div
              style={{
                fontFamily: "Inter",
                fontSize: 22,
                fontWeight: 500,
                color: "#666666",
                letterSpacing: "-0.01em",
              }}
            >
              {label}
            </div>
          ) : null}
          <div
            style={{
              fontFamily: "Inter",
              fontSize: title.length > 48 ? 58 : 68,
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
          {description ? (
            <div
              style={{
                fontFamily: "Inter",
                fontSize: 30,
                fontWeight: 500,
                lineHeight: 1.35,
                color: "#666666",
                maxWidth: 860,
              }}
            >
              {description}
            </div>
          ) : null}
        </div>

        <div
          style={{
            position: "relative",
            height: 4,
            width: 180,
            borderRadius: 999,
            background: "linear-gradient(90deg, #2bb8d9 0%, #8b5cf6 100%)",
          }}
        />
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [
        {
          name: "Sora",
          data: soraBold,
          style: "normal",
          weight: 700,
        },
        {
          name: "Inter",
          data: interMedium,
          style: "normal",
          weight: 500,
        },
      ],
    },
  );
}
