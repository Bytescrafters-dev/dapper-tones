import { NextResponse } from "next/server";
import { serverApiClient } from "../client";
import { getAccessTokenFromCookies } from "@/lib/cookies";

export const GET = async () => {
  const token = await getAccessTokenFromCookies();

  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { data } = await serverApiClient("/store-users/my-profile");
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: err.status ?? 500 },
    );
  }
};
