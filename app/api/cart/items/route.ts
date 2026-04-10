import { NextResponse } from "next/server";
import { serverApiClient } from "../../client";
import { getAccessTokenFromCookies } from "@/lib/cookies";
import { SuccessResponse } from "../types";

export const PUT = async (req: Request) => {
  const body = await req.json();
  const incomingCookies = req.headers.get("cookie") ?? "";
  const token = await getAccessTokenFromCookies();

  try {
    const { data, setCookieHeader } = await serverApiClient("/cart/items", {
      method: "PUT",
      body: JSON.stringify(body),
      token,
      forwardCookies: incomingCookies,
    });
    const res = NextResponse.json(data as SuccessResponse);
    if (setCookieHeader) res.headers.set("set-cookie", setCookieHeader);
    return res;
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: err.status ?? 500 },
    );
  }
};
