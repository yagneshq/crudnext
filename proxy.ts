import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const tokenObj = request.cookies.get("token");
  const token = tokenObj?.value;

  if (pathname === "/login" || pathname === "/signup") {
    return NextResponse.next();
  }

  if (!token) {
    if (pathname.startsWith("/api/")) {
      if (pathname.startsWith("/api/login")) {
        return NextResponse.next();
      }
      if (pathname.startsWith("/api/signup")) {
        return NextResponse.next();
      }
      return NextResponse.json(
        { error: "Unauthorized API access" },
        { status: 401 },
      );
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    return NextResponse.next();
  } catch (error) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("token");
    return response;
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
