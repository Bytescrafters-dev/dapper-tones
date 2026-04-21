import { NextResponse } from "next/server";
import { serverApiClient } from "../../../client";
import { getAccessTokenFromCookies } from "@/lib/cookies";

export const PUT = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  const body = await req.json();
  const token = await getAccessTokenFromCookies();
  const { id } = await params;

  try {
    const { data } = await serverApiClient(
      `/store-users/store-user-address/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(body),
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

export const DELETE = async (
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  const token = await getAccessTokenFromCookies();
  const { id } = await params;

  try {
    const { data } = await serverApiClient(
      `/store-users/store-user-address/${id}`,
      {
        method: "DELETE",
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
