import { NextResponse } from "next/server";
import {
  duplicateCandidates,
  getStats,
  scrapeLogs,
  alerts,
  jobs,
} from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({
    data: {
      stats: getStats(),
      jobs: jobs.length,
      alerts: alerts.length,
      scrape_logs: scrapeLogs,
      duplicate_candidates: duplicateCandidates,
    },
  });
}
