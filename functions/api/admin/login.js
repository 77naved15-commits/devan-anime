export async function onRequestPost({ request, env }) {
  try {
    const { password } = await request.json();

    if (!password || password !== env.ADMIN_PASSWORD) {
      return Response.json(
        { success: false, message: "Invalid password" },
        { status: 401 }
      );
    }

    const session = crypto.randomUUID();

    await env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS admin_sessions (id TEXT PRIMARY KEY, created_at TEXT DEFAULT CURRENT_TIMESTAMP)"
    ).run();

    await env.DB.prepare(
      "INSERT INTO admin_sessions (id) VALUES (?)"
    ).bind(session).run();

    return Response.json(
      { success: true },
      {
        headers: {
          "Set-Cookie": `admin_session=${session}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=86400`
        }
      }
    );
  } catch (error) {
    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
