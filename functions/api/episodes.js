export async function onRequestGet({ env }) {
  try {
    const result = await env.DB.prepare(
      `SELECT
        id,
        anime_id,
        episode_number,
        title,
        description,
        thumbnail_url,
        video_url
      FROM episodes
      WHERE LOWER(status) = 'published'
      ORDER BY anime_id, episode_number`
    ).all();

    return Response.json({
      success: true,
      episodes: result.results
    });

  } catch (error) {
    return Response.json({
      success: false,
      message: "Could not load episodes"
    }, { status: 500 });
  }
}
