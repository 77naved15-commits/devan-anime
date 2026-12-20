import { COOKIE_NAME, SESSION_SECONDS, createSession, json } from "./_auth.js";

export async function onRequestPost({ request, env }) {
  try {
    const { password } = await request.json();

    if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) {
      return json({ error: "Server is not configured." }, 500);
    }

    if (!password || password !== env.ADMIN_PASSWORD) {
      return json({ error: "Invalid password" }, 401);
    }

    const token = await createSession(env.SESSION_SECRET);

    return json({ success: true }, 200, {
      "Set-Cookie": `${COOKIE_NAME}=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${SESSION_SECONDS}`
    });
  } catch (error) {
    return json({ error: "Server error" }, 500);
  }
}