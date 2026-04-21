import { getAccessTokenFromCookies } from "@/lib/cookies";
import { serverApiClient } from "../../client";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  const body: FormData = await req.formData();
  const incomingCookies = req.headers.get("cookie") ?? "";
  const token = await getAccessTokenFromCookies();

  try {
    const { data } = await serverApiClient("/store/uploads/avatar", {
      method: "POST",
      body: body,
      token,
      forwardCookies: incomingCookies,
    });
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: err.status ?? 500 },
    );
  }
};
