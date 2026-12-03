import { DEFAULT_PPH21_INPUT, type PtkpStatus } from "@/lib/pph21/constants";

export const PPH21_OFFER_EXAMPLES = [
  { baseSalary: 8_000_000, ptkp: "TK/0" },
  { baseSalary: 12_000_000, ptkp: "TK/0" },
  { baseSalary: 15_000_000, ptkp: "K/1" },
  { baseSalary: 20_000_000, ptkp: "TK/0" },
] as const satisfies ReadonlyArray<{
  baseSalary: number;
  ptkp: PtkpStatus;
}>;

export const PPH21_THR_EXAMPLE = {
  ...DEFAULT_PPH21_INPUT,
  baseSalary: 8_000_000,
  bonus: 8_000_000,
  ptkp: "TK/0" as const,
};

export const PPH21_SOURCES = [
  {
    key: "djp" as const,
    href: "https://pajak.go.id/id/artikel/ter-tarif-pph-tidak-berubah-tapi",
  },
  {
    key: "pp" as const,
    href: "https://peraturan.bpk.go.id/Details/274247/pp-no-58-tahun-2023",
  },
  {
    key: "pmk" as const,
    href: "https://jdih.kemenkeu.go.id/dok/pmk-168-tahun-2023",
  },
] as const;