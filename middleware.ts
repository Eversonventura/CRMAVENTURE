import { NextResponse, type NextRequest } from "next/server";
import { destinoDoLinkAntigo } from "@/lib/redirect-vercel";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const destino = destinoDoLinkAntigo(request.headers.get("host"), request.nextUrl.pathname, request.nextUrl.search);
  if (destino) return NextResponse.redirect(destino, 307);
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
