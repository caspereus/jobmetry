import type { Metadata } from "next";

import { PrepPage } from "@/components/prep/prep-page";

export const metadata: Metadata = {
  title: "Answer bank",
};

export default function PrepRoute() {
  return <PrepPage />;
}
