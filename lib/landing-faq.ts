export const landingFaqKeys = [
  "what",
  "free",
  "who",
  "cv",
  "import",
  "data",
] as const;

export type LandingFaqKey = (typeof landingFaqKeys)[number];
