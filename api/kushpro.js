// Kush Pro relay #2 — Vercel (free). File ka path: api/kushpro.js
// Vercel project me Environment Variable: RELAY_SECRET = wahi secret jo Cloudflare me KUSHPRO_RELAY_SECRET hai
export const config = { runtime: "edge" };

export default async function handler(req) {
  if (req.method !== "POST") return new Response("ok");
  if (req.headers.get("x-relay-secret") !== process.env.RELAY_SECRET) {
    return new Response("forbidden", { status: 403 });
  }
  const up = await fetch("https://api.apisfreellm.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": req.headers.get("accept") || "application/json",
      "User-Agent": "Mozilla/5.0 (compatible; KushAI/1.0)",
    },
    body: await req.text(),
  });
  return new Response(up.body, {
    status: up.status,
    headers: { "Content-Type": up.headers.get("content-type") || "application/json" },
  });
}
