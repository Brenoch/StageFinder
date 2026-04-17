import { NextResponse } from "next/server";
import { alerts } from "@/lib/data";

export const dynamic = "force-static";

async function readBody(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return request.json();
  }

  const form = await request.formData();
  return Object.fromEntries(form.entries());
}

export function GET() {
  return NextResponse.json({ data: alerts });
}

export async function POST(request: Request) {
  const body = await readBody(request);
  const keywords = String(body.keywords ?? "");
  const channel = String(body.channel ?? "Email");

  if (!keywords) {
    return NextResponse.json(
      { error: "Informe palavras-chave" },
      { status: 400 },
    );
  }

  return NextResponse.json(
    {
      data: {
        id: `alert-${Date.now()}`,
        user_id: "user-demo",
        keywords,
        filters_json: {},
        channels: [channel],
      },
    },
    { status: 201 },
  );
}
