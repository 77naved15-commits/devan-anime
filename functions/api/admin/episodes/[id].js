function json(data, status = 200) {
  return Response.json(data, { status });
}

async function authorized(request, env) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)admin_session=([^;]+)/);

  if (!match) return false;

  const session = decodeURIComponent(match[1]);

  const result = await env.DB.prepare(
    "SELECT id FROM admin_sessions WHERE id = ?"
  ).bind(session).first();

  return !!result;
}

export async function onRequestPatch({ request, env, params }) {
  if (!(await authorized(request, env))) {
    return json({ success: false, message: "Unauthorized" }, 401);
  }

  try {
    const data = await request.json();

    await env.DB.prepare(
      `UPDATE episodes SET
      anime_id = ?, episode_number = ?, title = ?,
      description = ?, thumbnail_url = ?, video_url = ?,
      status = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`
    ).bind(
      data.anime_id,
      data.episode_number,
      data.title,
      data.description || "",
      data.thumbnail_url || "",
      data.video_url,
      data.status || "draft",
      params.id
    ).run();

    return json({ success: true });
  } catch (error) {
    return json({ success: false, message: "Update failed" }, 500);
  }
}

export async function onRequestDelete({ request, env, params }) {
  if (!(await authorized(request, env))) {
    return json({ success: false, message: "Unauthorized" }, 401);
  }

  await env.DB.prepare(
    "DELETE FROM episodes WHERE id = ?"
  ).bind(params.id).run();

  return json({ success: true });
}
