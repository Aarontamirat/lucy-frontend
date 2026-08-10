import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

export const dynamic = "force-dynamic";

const STRAPI_URL = (
  process.env.STRAPI_URL ??
  process.env.NEXT_PUBLIC_STRAPI_URL ??
  "http://localhost:1337"
).replace(/\/$/, "");
const submissionSchema = z.object({
  formSlug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .max(120),
  values: z.record(z.string().max(100), z.string().trim().max(2000)),
  website: z.string().max(0).optional(),
});

const attempts = new Map<string, number>();
const RATE_LIMIT_MS = 60_000;

export async function POST(request: NextRequest) {
  const clientId =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "anonymous";
  const lastAttempt = attempts.get(clientId) ?? 0;
  if (Date.now() - lastAttempt < RATE_LIMIT_MS)
    return NextResponse.json(
      { error: "Please wait before trying again." },
      { status: 429 },
    );

  const parsed = submissionSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success)
    return NextResponse.json(
      { error: "Invalid form submission." },
      { status: 400 },
    );
  if (parsed.data.website)
    return NextResponse.json({ ok: true }, { status: 202 });
  attempts.set(clientId, Date.now());

  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (process.env.STRAPI_FORM_API_TOKEN)
    headers.Authorization = `Bearer ${process.env.STRAPI_FORM_API_TOKEN}`;
  const sourceIpHash = createHash("sha256").update(clientId).digest("hex");
  const response = await fetch(`${STRAPI_URL}/api/submissions`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      data: {
        formSlug: parsed.data.formSlug,
        payload: parsed.data.values,
        sourceIpHash,
      },
    }),
    cache: "no-store",
  });
  if (!response.ok)
    return NextResponse.json(
      { error: "Submission service unavailable." },
      { status: 503 },
    );
  return NextResponse.json({ ok: true }, { status: 201 });
}
