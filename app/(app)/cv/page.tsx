import type { Metadata } from "next";

import { CvListPage } from "@/components/cv/cv-list-page";

export const metadata: Metadata = {
  title: "Resume",
};

export default function CvRoute() {
  return <CvListPage />;
}
