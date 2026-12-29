import { json, requireAdmin } from "../_auth.js";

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
  const rawSources = String(body.video_sources_text ?? "").split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (rawSources.length > 8) return { error: "Use at most 8 alternate servers per episode." };
  const video_sources = [];
  for (const line of rawSources) {
    const separator = line.indexOf("|");
    if (separator < 1) return { error: "Each server line must use: Server name | HTTPS video URL" };
    const name = clean(line.slice(0, separator), 40);
    const url = clean(line.slice(separator + 1), 1000);
    if (!name || !/^https:\/\/[^\s]+$/i.test(url)) return { error: "Every alternate server needs a name and valid HTTPS URL." };
    video_sources.push({ name, url });
  }
  const status = body.status === "draft" ? "draft" : "published";
  if (!/^[a-z0-9][a-z0-9-]{1,39}$/i.test(anime_id)) return { error: "Enter a valid anime ID from the catalogue." };
  if (!Number.isInteger(episode_number) || episode_number < 1 || episode_number > 99999) return { error: "Episode number must be a positive whole number." };
  if (!title) return { error: "Episode title is required." };
  for (const value of [thumbnail_url, video_url]) {
    if (value && !/^https:\/\/[^\s]+$/i.test(value)) return { error: "Thumbnail and video links must use HTTPS URLs." };
  }
  if (video_url && !/^https:\/\/[^\s]+$/i.test(video_url)) return { error: "Primary video URL must use HTTPS." };
  return { anime_id, episode_number, title, description, thumbnail_url, video_url, video_sources, status };
}
export async function onRequestGet(context) {
  const denied = await requireAdmin(context);
  if (denied) return denied;
  try {
    const { results = [] } = await context.env.DB.prepare(
      "SELECT id, anime_id, episode_number, title, description, thumbnail_url, video_url, video_sources, status, created_at, updated_at FROM episodes ORDER BY anime_id, episode_number"
    ).all();
    const episodes = results.map(row => {
      let video_sources = [];
      try { video_sources = JSON.parse(row.video_sources || "[]"); } catch {}
      return { ...row, video_sources };
    });
    return json({ episodes });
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
      `INSERT INTO episodes (anime_id, episode_number, title, description, thumbnail_url, video_url, video_sources, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(data.anime_id, data.episode_number, data.title, data.description, data.thumbnail_url, data.video_url, JSON.stringify(data.video_sources), data.status).run();
    return json({ ok: true, id: result.meta.last_row_id });
  } catch (error) {
    if (String(error).includes("UNIQUE")) return json({ error: "This episode number already exists for this anime. Edit that entry instead." }, 409);
    return json({ error: "Could not save episode. Check the database setup." }, 500);
  }
}
