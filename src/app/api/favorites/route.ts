import { NextResponse } from "next/server";
import { getJobById } from "@/lib/data";

export const dynamic = "force-static";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const jobId = String(body.job_id ?? body.jobId ?? "");
  const job = getJobById(jobId);

  if (!job) {
    return NextResponse.json({ error: "Vaga invalida" }, { status: 400 });
  }

  return NextResponse.json(
    {
      data: {
        id: `fav-${job.id}`,
        user_id: "user-demo",
        job_id: job.id,
      },
    },
    { status: 201 },
  );
}
