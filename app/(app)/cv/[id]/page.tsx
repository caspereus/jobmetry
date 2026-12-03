import type { Metadata } from "next";

import { CvEditorPage } from "@/components/cv/cv-editor-page";

export const metadata: Metadata = {
  title: "Edit CV",
};

type CvEditorRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function CvEditorRoute({ params }: CvEditorRouteProps) {
  const { id } = await params;
  return <CvEditorPage cvId={id} />;
}
