import { NextResponse } from "next/server";
import { serverApiClient } from "../client";
import { getAccessTokenFromCookies } from "@/lib/cookies";
import { CartResponse } from "./types";

function withSetCookie(res: NextResponse, setCookie: string | null) {
  if (setCookie) res.headers.set("set-cookie", setCookie);
  return res;
}

export const GET = async (req: Request) => {
  const { searchParams } = new URL(req.url);
  const storeSlug = searchParams.get("storeSlug");
  const incomingCookies = req.headers.get("cookie") ?? "";
  const token = await getAccessTokenFromCookies();

  try {
    const { data, setCookieHeader } = await serverApiClient(
      `/cart?storeSlug=${storeSlug}`,
      { token, forwardCookies: incomingCookies },
    );

    return withSetCookie(
      NextResponse.json(data as CartResponse),
      setCookieHeader,
    );
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: err.status ?? 500 },
    );
  }
};

export const POST = async (req: Request) => {
  const body = await req.json();
  const incomingCookies = req.headers.get("cookie") ?? "";
  const token = await getAccessTokenFromCookies();

  try {
    const { data, setCookieHeader } = await serverApiClient("/cart/items", {
      method: "POST",
      body: JSON.stringify(body),
      token,
      forwardCookies: incomingCookies,
    });
    return withSetCookie(
      NextResponse.json(data as CartResponse),
      setCookieHeader,
    );
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: err.status ?? 500 },
    );
  }
};
