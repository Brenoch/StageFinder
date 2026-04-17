import { NextResponse } from "next/server";

export const dynamic = "force-static";

async function readBody(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return request.json();
  }

  const form = await request.formData();
  return Object.fromEntries(form.entries());
}

export async function POST(request: Request) {
  const body = await readBody(request);
  const email = String(body.email ?? "");
  const password = String(body.password ?? "");

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email e senha sao obrigatorios" },
      { status: 400 },
    );
  }

  return NextResponse.json({
    token: "stagefinder-demo-token",
    user: {
      id: "user-demo",
      name: "Candidato Demo",
      email,
    },
  });
}
