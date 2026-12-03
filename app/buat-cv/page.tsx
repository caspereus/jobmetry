import { redirect } from "next/navigation";

import { getPublicPath, getTranslations } from "@/lib/i18n";
import { createClient } from "@/utils/supabase/server";

export default async function BuatCvRoute() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/cv");
  }

  const { locale } = await getTranslations();
  redirect(`${getPublicPath("/", locale)}#cv`);
}
