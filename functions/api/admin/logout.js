export async function onRequestPost({ request, env }) {
  try {
    const cookie = request.headers.get("Cookie") || "";
    const match = cookie.match(/(?:^|;\s*)admin_session=([^;]+)/);

    if (match) {
      await env.DB.prepare(
        "DELETE FROM admin_sessions WHERE id = ?"
      ).bind(decodeURIComponent(match[1])).run();
    }

    return Response.json(
      { success: true },
      {
        headers: {
          "Set-Cookie": "admin_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0"
        }
      }
    );
  } catch (error) {
    return Response.json(
      { success: false },
      { status: 500 }
    );
  }
}
