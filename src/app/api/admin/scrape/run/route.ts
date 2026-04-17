import { NextResponse } from "next/server";
import { scrapeLogs } from "@/lib/data";

export const dynamic = "force-static";

export async function POST() {
  return NextResponse.json({
    status: "queued",
    message: "Coleta demo iniciada",
    rules: {
      robots: true,
      rate_limit: "60 rpm",
      retries: 3,
      dedupe_score: 0.84,
    },
    latest_logs: scrapeLogs,
  });
}
