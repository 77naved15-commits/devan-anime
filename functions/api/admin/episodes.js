function json(data, status = 200) {
  return Response.json(data, { status });
}

function getSession(request) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)admin_session=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

async function authorized(request, env) {
  const session = getSession(request);
  if (!session) return false;

  const result = await env.DB.prepare(
    "SELECT id FROM admin_sessions WHERE id = ?"
  ).bind(session).first();

  return !!result;
}

export async function onRequestGet({ request, env }) {
  if (!(await authorized(request, env))) {
    return json({ success: false, message: "Unauthorized" }, 401);
  }

  const result = await env.DB.prepare(
    "SELECT * FROM episodes ORDER BY anime_id, episode_number"
  ).all();

  return json({ success: true, episodes: result.results });
}

export async function onRequestPost({ request, env }) {
  if (!(await authorized(request, env))) {
    return json({ success: false, message: "Unauthorized" }, 401);
  }

  try {
    const data = await request.json();

    if (!data.anime_id || !data.episode_number || !data.title || !data.video_url) {
      return json({ success: false, message: "Required fields missing" }, 400);
    }

    const result = await env.DB.prepare(
      `INSERT INTO episodes
      (anime_id, episode_number, title, description, thumbnail_url, video_url, status)
      VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      data.anime_id,
      data.episode_number,
      data.title,
      data.description || "",
      data.thumbnail_url || "",
      data.video_url,
      data.status || "draft"
    ).run();

    return json({ success: true, id: result.meta.last_row_id });
  } catch (error) {
    return json({ success: false, message: "Could not save episode" }, 500);
  }
}

export async function onRequestPatch({ request, env, params }) {
  if (!(await authorized(request, env))) {
    return json({ success: false, message: "Unauthorized" }, 401);
  }

  try {
    const id = params.id;
    const data = await request.json();

    await env.DB.prepare(
      `UPDATE episodes SET
      anime_id = ?, episode_number = ?, title = ?, description = ?,
      thumbnail_url = ?, video_url = ?, status = ?,
      updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`
    ).bind(
      data.anime_id,
      data.episode_number,
      data.title,
      data.description || "",
      data.thumbnail_url || "",
      data.video_url,
      data.status || "draft",
      id
    ).run();

    return json({ success: true });
  } catch (error) {
    return json({ success: false, message: "Could not update episode" }, 500);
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
