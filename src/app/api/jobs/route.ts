import { NextResponse } from "next/server";
import { getFilteredJobs, type JobFilters } from "@/lib/data";

export const dynamic = "force-static";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filters: JobFilters = {
    q: searchParams.get("q") ?? undefined,
    city: searchParams.get("city") ?? undefined,
    modality: searchParams.getAll("modality"),
    area: searchParams.get("area") ?? undefined,
    stack: searchParams.getAll("stack"),
    company: searchParams.get("company") ?? undefined,
    salaryMin: searchParams.get("salaryMin") ?? undefined,
    salaryMax: searchParams.get("salaryMax") ?? undefined,
    date: searchParams.get("date") ?? undefined,
  };
  const data = getFilteredJobs(filters);

  return NextResponse.json({
    data,
    total: data.length,
    filters,
  });
}
