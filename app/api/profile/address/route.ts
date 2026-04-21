import { NextResponse } from "next/server";
import { serverApiClient } from "../../client";
import { getAccessTokenFromCookies } from "@/lib/cookies";

export const GET = async () => {
  const token = await getAccessTokenFromCookies();

  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { data } = await serverApiClient(
      "/store-users/store-user-addresses",
      {
        token,
      },
    );
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: err.status ?? 500 },
    );
  }
};

export const POST = async (req: Request) => {
  const body = await req.json();
  //const incomingCookies = req.headers.get("cookie") ?? "";
  const token = await getAccessTokenFromCookies();

  try {
    const { data } = await serverApiClient("/store-users/store-user-address", {
      method: "POST",
      body: JSON.stringify(body),
      token,
      //forwardCookies: incomingCookies,
    });
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: err.status ?? 500 },
    );
  }
};

