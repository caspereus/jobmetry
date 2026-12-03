import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/lib/og-image";
import { fetchSharedCvByToken } from "@/lib/cv/db";
import { siteConfig } from "@/lib/site";
import { createClient } from "@/utils/supabase/server";

export const alt = `Shared CV — ${siteConfig.name}`;
export const size = ogImageSize;
export const contentType = ogImageContentType;

type SharedCvOgImageProps = {
  params: Promise<{ token: string }>;
};

export default async function Image({ params }: SharedCvOgImageProps) {
  const { token } = await params;

  try {
    const supabase = await createClient();
    const cv = await fetchSharedCvByToken(supabase, token);

    if (cv) {
      return createOgImage({
        label: "CV",
        title: cv.title,
        description: `Dibagikan lewat ${siteConfig.name}`,
      });
    }
  } catch {
    // Fall through to generic image.
  }

  return createOgImage({
    label: "CV",
    title: "CV dibagikan",
    description: `Lihat CV lewat ${siteConfig.name}`,
  });
}
