export const pph21FaqKeys = [
  "bruteVsTakeHome",
  "allowanceTaxed",
  "thrMonth",
  "bpjsSplit",
  "terVsDecember",
  "npwp",
  "matchesSlip",
  "trackOffer",
] as const;

export type Pph21FaqKey = (typeof pph21FaqKeys)[number];
