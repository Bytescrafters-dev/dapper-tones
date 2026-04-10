import { NextResponse } from "next/server";
import { serverApiClient } from "../../../../client";
import { getAccessTokenFromCookies } from "@/lib/cookies";
import { SuccessResponse } from "../../../types";

export const DELETE = async (
  req: Request,
  { params }: { params: Promise<{ cartId: string; itemId: string }> },
) => {
  const { cartId, itemId } = await params;
  const incomingCookies = req.headers.get("cookie") ?? "";
  const token = await getAccessTokenFromCookies();

  try {
    const { data, setCookieHeader } = await serverApiClient(
      `/cart/${cartId}/items/${itemId}`,
      { method: "DELETE", token, forwardCookies: incomingCookies },
    );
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
