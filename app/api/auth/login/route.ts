import { setAuthCookies } from "@/lib/cookies";
import { env } from "@/lib/env";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  const body = await req.json();
  const incomingCookies = req.headers.get("cookie") ?? "";

  const { storeSlug, email, password } = body;

  try {
    const res = await fetch(
      `${env.BACKEND_URL}/auth/store/${storeSlug}/login`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(incomingCookies ? { cookie: incomingCookies } : {}),
        },
        body: JSON.stringify({ email, password }),
      },
    );

    console.log(res);

    if (!res.ok) {
      return NextResponse.json(
        { message: "Invalid Credentials" },
        { status: 401 },
      );
    }

    const data = await res.json();
    const access = data?.access;
    const refresh = data?.refresh;
    if (!(access && refresh)) {
      return NextResponse.json(
        { message: "Invalid login response" },
        { status: 500 },
      );
    }

    await setAuthCookies(access, 10 * 60 * 60, refresh, 60 * 60 * 24 * 30);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ message: "Login Error" }, { status: 500 });
  }
};
