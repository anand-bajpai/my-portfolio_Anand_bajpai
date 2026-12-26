import { portfolioAnswer } from "./portfolio";

export async function POST(request: Request) {
  const error = (status: number) => Response.json({ error: "Unable to answer this request." }, { status });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return error(415);
  if (Number(request.headers.get("content-length")) > 2048) return error(413);
  const body = await request.json().catch(() => null);
  const question = typeof body?.question === "string" ? body.question.trim() : "";
  if (!question || question.length > 300) return error(400);
  if (!process.env.ASSISTANT_URL && process.env.NODE_ENV !== "development") {
    return Response.json(portfolioAnswer(question), { headers: { "Cache-Control": "no-store" } });
  }
  try {
    const url = new URL("/ask", process.env.ASSISTANT_URL || "http://127.0.0.1:8000");
    const result = await fetch(url, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ question }), cache: "no-store", signal: AbortSignal.timeout(11000)
    });
    if (!result.ok) return error(result.status === 429 ? 429 : 503);
    const data = await result.json();
    if (typeof data?.answer !== "string" || !Array.isArray(data.sources) ||
      data.sources.some((s: { href: string; title: string }) => typeof s?.title !== "string" || !/^\/(#|work\/)[a-z0-9-]+$/.test(s.href))) return error(502);
    return Response.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch { return error(503) }
}
