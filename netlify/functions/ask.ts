import { POST } from "../../src/app/api/ask/route";

export const config = { path: "/api/ask" };

export default async function ask(request: Request) {
  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { Allow: "POST" } });
  }
  return POST(request);
}
