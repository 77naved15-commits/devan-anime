export async function onRequestGet({ request, env }) {
  try {
    const cookie = request.headers.get("Cookie") || "";
    const match = cookie.match(/(?:^|;\s*)admin_session=([^;]+)/);

    if (!match) {
      return Response.json({ loggedIn: false }, { status: 401 });
    }

    const session = decodeURIComponent(match[1]);

    const result = await env.DB.prepare(
      "SELECT id FROM admin_sessions WHERE id = ?"
    ).bind(session).first();

    if (!result) {
      return Response.json({ loggedIn: false }, { status: 401 });
    }

    return Response.json({ loggedIn: true });
  } catch (error) {
    return Response.json(
      { loggedIn: false, message: "Server error" },
      { status: 500 }
    );
  }
}
