import { type NextRequest, NextResponse } from "next/server";

import {
  getAuthRedirectOrigin,
  resolvePostAuthRedirectPath,
} from "@/lib/auth-config";
import { createClient } from "@/utils/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next");
  const redirectOrigin = getAuthRedirectOrigin(request);

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const redirectPath = resolvePostAuthRedirectPath(
        user?.email,
        nextParam,
      );
      return NextResponse.redirect(`${redirectOrigin}${redirectPath}`);
    }
  }

  return NextResponse.redirect(`${redirectOrigin}/auth/auth-code-error`);
}
