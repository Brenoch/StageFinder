import { NextResponse } from "next/server";
import { sourceDirectories } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({
    data: sourceDirectories,
    total: sourceDirectories.length,
  });
}
