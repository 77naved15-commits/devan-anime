import { COOKIE_NAME, SESSION_SECONDS, createSession, json } from "./_auth.js";

export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) {
    return json({ error: "Admin secrets are not configured in Cloudflare yet." }, 503);
  }
  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
  const password = String(body.password || "");
  if (password.length > 200 || password !== env.ADMIN_PASSWORD) {
    return json({ error: "Incorrect password." }, 401);
  }
  const token = await createSession(env.SESSION_SECRET);
  return json({ ok: true }, 200, {
    "Set-Cookie": `${COOKIE_NAME}=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${SESSION_SECONDS}`
  });
}
