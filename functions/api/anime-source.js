
export async function onRequestGet({ request, env }) {
  const key = env.ANIMEDOC_API_KEY;

  if (!key) {
    return Response.json({ ok: false, error: "API key missing." }, { status: 500 });
  }

  const url = new URL(request.url);
  const title = (url.searchParams.get("title") || "").trim();
  const season = Number(url.searchParams.get("se") || 1);
  const episode = Number(url.searchParams.get("ep") || 1);

  if (!title || title.length > 100 ||
      !Number.isInteger(season) || season < 0 ||
      !Number.isInteger(episode) || episode < 0) {
    return Response.json({
      ok: false,
      error: "Valid title, season and episode are required."
    }, { status: 400 });
  }

  const headers = {
    "X-API-Key": key,
    "Content-Type": "application/json"
  };

  try {
    // 1. Search anime title
    const searchResponse = await fetch(
      "https://api.animedoc.cloud/api/v2/anime/search/",
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          keyword: title,
          page: 1,
          perPage: 10,
          subjectType: 2
        }),
        cache: "no-store"
      }
    );

    const searchData = await searchResponse.json();

    if (!searchResponse.ok) {
      return Response.json({
        ok: false,
        stage: "search",
        error: searchData.detail || searchData.error || "Search failed."
      }, { status: searchResponse.status });
    }

    const items = searchData?.data?.items || [];
    const normalize = value =>
      String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");

    const match = items.find(item =>
      normalize(item.title) === normalize(title)
    );

    if (!match) {
      return Response.json({
        ok: true,
        found: false,
        message: "Exact title match not found. Choose a matching title first.",
        matches: items.slice(0, 10).map(item => ({
          title: item.title,
          hasResource: item.hasResource || false
        }))
      });
    }

    // 2. Check selected episode sources
    const params = new URLSearchParams({
      subjectId: match.subjectId,
      detailPath: match.detailPath,
      se: String(season),
      ep: String(episode)
    });

    const sourceResponse = await fetch(
      "https://api.animedoc.cloud/api/v2/anime/media-sources/?" + params,
      {
        headers: { "X-API-Key": key },
        cache: "no-store"
      }
    );

    const sourceData = await sourceResponse.json();

    if (!sourceResponse.ok) {
      return Response.json({
        ok: false,
        stage: "media-sources",
        title: match.title,
        error: sourceData.detail || sourceData.error || "Source lookup failed."
      }, { status: sourceResponse.status });
    }

    const data = sourceData.data || {};
    const sources = (data.downloads || []).filter(
      item => item.url && !item.vipLocked
    );

    return Response.json({
      ok: true,
      found: true,
      title: match.title,
      requested: { season, episode },
      playable: Boolean(data.playable),
      resolved: data.resolved || null,
      sourceCount: sources.length,
      resolutions: sources.map(item => item.resolution).filter(Boolean),
      message: data.playable
        ? "Episode source found. Playback is not enabled on the Free plan."
        : "No playable source found for this episode."
    });

  } catch (error) {
    return Response.json({
      ok: false,
      error: "AnimeDoc connection failed."
    }, { status: 502 });
  }
}
