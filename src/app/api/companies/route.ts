import { NextResponse } from "next/server";
import { getCompanies } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({
    data: getCompanies(),
  });
}
