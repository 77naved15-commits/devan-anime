
export async function onRequestGet({ env }) {
  if (!env.ANIMEDOC_API_KEY) {
    return Response.json({
      ok: false,
      error: "ANIMEDOC_API_KEY secret is missing."
    }, { status: 500 });
  }

  try {
    const response = await fetch(
      "https://api.animedoc.cloud/api/v2/account/",
      {
        headers: {
          "X-API-Key": env.ANIMEDOC_API_KEY
        },
        cache: "no-store"
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return Response.json({
        ok: false,
        status: response.status,
        error: result.detail || result.error || "API request failed."
      }, { status: response.status });
    }

    return Response.json({
      ok: true,
      plan: result.plan?.name || "Unknown",
      features: result.features || {},
      limits: result.limits || {},
      usage: result.usage || {}
    });

  } catch (error) {
    return Response.json({
      ok: false,
      error: "Could not connect to AnimeDoc."
    }, { status: 502 });
  }
}
