import { json, requireAdmin } from "../_auth.js";

const allowedAnime = new Set(["dragon-ball", "naruto", "one-piece", "attack-on-titan"]);
function clean(value, max) {
  return String(value ?? "").trim().slice(0, max);
}
function validate(body) {
  const anime_id = clean(body.anime_id, 40);
  const episode_number = Number(body.episode_number);
  const title = clean(body.title, 180);
  const description = clean(body.description, 2000);
  const thumbnail_url = clean(body.thumbnail_url, 1000);
  const video_url = clean(body.video_url, 1000);
  const status = body.status === "draft" ? "draft" : "published";
  if (!allowedAnime.has(anime_id)) return { error: "Choose a valid anime." };
  if (!Number.isInteger(episode_number) || episode_number < 1 || episode_number > 99999) return { error: "Episode number must be a positive whole number." };
  if (!title) return { error: "Episode title is required." };
  for (const value of [thumbnail_url, video_url]) {
    if (value && !/^https:\/\/[^\s]+$/i.test(value)) return { error: "Thumbnail and video links must use HTTPS URLs." };
  }
  return { anime_id, episode_number, title, description, thumbnail_url, video_url, status };
}
export async function onRequestGet(context) {
  const denied = await requireAdmin(context);
  if (denied) return denied;
  try {
    const { results = [] } = await context.env.DB.prepare(
      "SELECT id, anime_id, episode_number, title, description, thumbnail_url, video_url, status, created_at, updated_at FROM episodes ORDER BY anime_id, episode_number"
    ).all();
    return json({ episodes: results });
  } catch (error) {
    return json({ error: "Database is not ready. Apply the D1 migration first." }, 503);
  }
}
export async function onRequestPost(context) {
  const denied = await requireAdmin(context);
  if (denied) return denied;
  let body;
  try { body = await context.request.json(); } catch { return json({ error: "Invalid request." }, 400); }
  const data = validate(body);
  if (data.error) return json({ error: data.error }, 400);
  try {
    const result = await context.env.DB.prepare(
      `INSERT INTO episodes (anime_id, episode_number, title, description, thumbnail_url, video_url, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).bind(data.anime_id, data.episode_number, data.title, data.description, data.thumbnail_url, data.video_url, data.status).run();
    return json({ ok: true, id: result.meta.last_row_id });
  } catch (error) {
    if (String(error).includes("UNIQUE")) return json({ error: "This episode number already exists for this anime. Edit that entry instead." }, 409);
    return json({ error: "Could not save episode. Check the database setup." }, 500);
  }
}
