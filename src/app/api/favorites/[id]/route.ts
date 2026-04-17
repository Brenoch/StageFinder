import { NextResponse } from "next/server";

export const dynamic = "force-static";

type RouteProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return [{ id: "fav-bairesdev-frontend-indeed" }, { id: "fav-java-fintech" }];
}

export async function DELETE(_request: Request, { params }: RouteProps) {
  const { id } = await params;

  return NextResponse.json({
    deleted: true,
    id,
  });
}
