export const siteConfig = {
  name: "Jobmetry",
  title: "Jobmetry. Alat buat lamaran yang lebih produktif",
  description:
    "CV, lamaran, interview, sama reminder tercatat di satu tempat. Kamu fokus apply, tiap lamaran tetap jalan.",
  language: "id",
  author: {
    name: "Aldy Kusuma",
    url: "https://www.ialdyksma.dev",
  },
  keywords: [
    "jobmetry",
    "job tracker",
    "lamaran kerja",
    "job search",
    "interview tracker",
    "application tracker",
    "pencarian kerja",
    "cv online",
    "buat cv",
    "cv builder",
    "bagikan cv",
    "curriculum vitae",
  ],
} as const;

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/\/$/, "")}`;
  }

  return "http://localhost:3000";
}

export function absoluteUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath}`;
}
