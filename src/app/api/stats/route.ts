import { NextResponse } from "next/server";
import { getStats, getTrendData } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({
    data: {
      ...getStats(),
      trends: getTrendData(),
    },
  });
}
