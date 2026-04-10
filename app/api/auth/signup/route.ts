import { env } from "@/lib/env";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  const body = await req.json();

  const { storeSlug, firstName, lastName, email, password } = body;

  console.log(`${env.BACKEND_URL}/store/${storeSlug}/signup`);

  try {
    const res = await fetch(
      `${env.BACKEND_URL}/auth/store/${storeSlug}/signup`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password }),
      },
    );

    console.log(res);

    if (!res.ok) {
      return NextResponse.json(
        { message: "Failed to signup" },
        { status: 401 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ message: "Signup Error" }, { status: 500 });
  }
};
