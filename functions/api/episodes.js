import { json } from "./admin/_auth.js";
export async function onRequestGet({ env }) {
  try {
    const { results = [] } = await env.DB.prepare(
      "SELECT id, anime_id, episode_number, title, description, thumbnail_url, video_url, created_at FROM episodes WHERE status='published' ORDER BY created_at DESC, id DESC LIMIT 60"
    ).all();
    return json({ episodes: results }, 200, { "Cache-Control": "public, max-age=60" });
  } catch {
    return json({ episodes: [], setup: false }, 200, { "Cache-Control": "no-store" });
  }
}
