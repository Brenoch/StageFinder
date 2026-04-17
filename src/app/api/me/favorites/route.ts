import { NextResponse } from "next/server";
import { favoriteJobIds, jobs } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({
    data: jobs.filter((job) => favoriteJobIds.includes(job.id)),
  });
}
