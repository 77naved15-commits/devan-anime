import { json, requireAdmin } from "../_auth.js";
function clean(value, max) { return String(value ?? "").trim().slice(0, max); }
function validate(body) {
  const anime_id = clean(body.anime_id, 40);
  const episode_number = Number(body.episode_number);
  const title = clean(body.title, 180);
  const description = clean(body.description, 2000);
  const thumbnail_url = clean(body.thumbnail_url, 1000);
  const video_url = clean(body.video_url, 1000);
  const status = body.status === "draft" ? "draft" : "published";
  if (!/^[a-z0-9][a-z0-9-]{1,39}$/i.test(anime_id)) return { error: "Enter a valid anime ID from the catalogue." };
  if (!Number.isInteger(episode_number) || episode_number < 1 || episode_number > 99999) return { error: "Episode number must be a positive whole number." };
  if (!title) return { error: "Episode title is required." };
  for (const value of [thumbnail_url, video_url]) {
    if (value && !/^https:\/\/[^\s]+$/i.test(value)) return { error: "Thumbnail and video links must use HTTPS URLs." };
  }
  return { anime_id, episode_number, title, description, thumbnail_url, video_url, status };
}
export async function onRequestPatch(context) {
  const denied = await requireAdmin(context);
  if (denied) return denied;
  const id = Number(context.params.id);
  if (!Number.isInteger(id) || id < 1) return json({ error: "Invalid episode ID." }, 400);
  let body;
  try { body = await context.request.json(); } catch { return json({ error: "Invalid request." }, 400); }
  const data = validate(body);
  if (data.error) return json({ error: data.error }, 400);
  try {
    const result = await context.env.DB.prepare(
      `UPDATE episodes SET anime_id=?, episode_number=?, title=?, description=?, thumbnail_url=?, video_url=?, status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`
    ).bind(data.anime_id, data.episode_number, data.title, data.description, data.thumbnail_url, data.video_url, data.status, id).run();
    if (!result.meta.changes) return json({ error: "Episode not found." }, 404);
    return json({ ok: true });
  } catch (error) {
    if (String(error).includes("UNIQUE")) return json({ error: "That episode number already exists for this anime." }, 409);
    return json({ error: "Could not update episode." }, 500);
  }
}
export async function onRequestDelete(context) {
  const denied = await requireAdmin(context);
  if (denied) return denied;
  const id = Number(context.params.id);
  if (!Number.isInteger(id) || id < 1) return json({ error: "Invalid episode ID." }, 400);
  const result = await context.env.DB.prepare("DELETE FROM episodes WHERE id=?").bind(id).run();
  if (!result.meta.changes) return json({ error: "Episode not found." }, 404);
  return json({ ok: true });
}
