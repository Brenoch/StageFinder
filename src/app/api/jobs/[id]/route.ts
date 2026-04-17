import { NextResponse } from "next/server";
import { getJobById, jobs } from "@/lib/data";

export const dynamic = "force-static";

type RouteProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export async function GET(_request: Request, { params }: RouteProps) {
  const { id } = await params;
  const job = getJobById(id);

  if (!job) {
    return NextResponse.json({ error: "Vaga nao encontrada" }, { status: 404 });
  }

  return NextResponse.json({ data: job });
}
