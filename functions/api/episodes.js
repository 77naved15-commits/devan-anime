import { json } from "./admin/_auth.js";

export async function onRequestGet({ request, env }) {
  try {
    const url = new URL(request.url);
    const animeId = String(url.searchParams.get("anime_id") || "").trim();
    const episodeNumber = Number(url.searchParams.get("episode_number"));

    // Targeted lookup prevents older episodes from disappearing behind the public 60-item shelf limit.
    if (animeId) {
      if (!/^[a-z0-9][a-z0-9-]{1,39}$/i.test(animeId) || !Number.isInteger(episodeNumber) || episodeNumber < 1) {
        return json({ episodes: [], error: "Invalid anime or episode lookup." }, 400);
      }
      const { results = [] } = await env.DB.prepare(
        "SELECT id, anime_id, episode_number, title, description, thumbnail_url, video_url, video_sources, created_at FROM episodes WHERE status='published' AND anime_id=? AND episode_number=? LIMIT 1"
      ).bind(animeId, episodeNumber).all();
      const episodes = results.map(row => {
        let video_sources = [];
        try { video_sources = JSON.parse(row.video_sources || "[]"); } catch {}
        return { ...row, video_sources };
      });
      return json({ episodes }, 200, { "Cache-Control": "public, max-age=30" });
    }

    const { results = [] } = await env.DB.prepare(
      "SELECT id, anime_id, episode_number, title, description, thumbnail_url, video_url, video_sources, created_at FROM episodes WHERE status='published' ORDER BY created_at DESC, id DESC LIMIT 60"
    ).all();
    const episodes = results.map(row => {
      let video_sources = [];
      try { video_sources = JSON.parse(row.video_sources || "[]"); } catch {}
      return { ...row, video_sources };
    });
    return json({ episodes }, 200, { "Cache-Control": "public, max-age=60" });
  } catch {
    return json({ episodes: [], setup: false }, 200, { "Cache-Control": "no-store" });
  }
}
